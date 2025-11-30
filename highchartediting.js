import { Plugin, toWidget } from 'ckeditor5';

export default class HighchartEditing extends Plugin {
    // init() {
    //     // Define the schema for the Highchart element in the editor's model
    //     this.editor.model.schema.register( 'highchart', {
    //         isObject: true, // A single block element
    //         allowIn: '$root',
    //         allowAttributes: [ 'data-chart-config' ] // Store config as JSON string
    //     } );

    //     // Define a command to insert the highchart
    //     this.editor.commands.add( 'insertHighchartCommand', {
    //         exec: ( editor, chartData ) => {
    //             editor.model.change( writer => {
    //                 const highchartElement = writer.createElement( 'highchart', {
    //                     'data-chart-config': JSON.stringify(chartData)
    //                 } );
    //                 editor.model.insertContent( highchartElement );
    //             } );
    //         }
    //     } );

    //     // Set up the data conversion from model to view (and vice versa)
    //     // This is a complex part where you render the actual chart for the user.
    //     // You would need to use Highcharts library here to render the chart
    //     // in a non-editable HTML element inside the editor view.
    // }

     init() {
        const editor = this.editor;
        editor.model.schema.register('highchartContainer', {
            // highchartContainer will be treated as an atomic block object
            inheritAllFrom: '$blockObject', 
            isObject: true,
            allowAttributes: ['chart-config-json'] // Store configuration here
        });
        
        // Setup the converters here (downcast and upcast)...
        this._setupConverters(editor);
    }
    
    _setupConverters(editor) {
     // Inside highchartediting.js, within _setupConverters(editor)

editor.conversion.for('downcast').elementToElement({
    model: 'highchartContainer',
    view: (modelElement, { writer: viewWriter }) => {
        // Create a <div class="highchart-widget"> container in the editor view
        const container = viewWriter.createContainerElement('div', {
            class: 'highchart-widget'
        });

        // Use a UIElement to render the actual Highchart *dynamically* 
        // inside the editor's view using a callback function.
        const uiElement = viewWriter.createUIElement('div', null, function( domDocument ) {

            const domElement = domDocument.createElement('div');
            // 'this' in the callback refers to the view writer/element context

            // --- HIGHCHARTS RENDERING LOGIC ---
            // You need the Highcharts library available globally or imported here
            // This code runs *after* the DOM element is appended to the editor's view.

            // Get config from model attribute
            const configJson = modelElement.getAttribute('chart-config-json');
            const config = JSON.parse(configJson);

            // Render the chart immediately into the DOM element
            // You need Highcharts JS imported in your main project entry point
            if (window.Highcharts) {
                window.Highcharts.chart(domElement, config);
            } else {
                domElement.textContent = 'Highcharts library not found.';
            }

            return domElement;
        });
                //     // Get config from model attribute
        //     const configJson = modelElement.getAttribute('chart-config-json');
        //     const config = JSON.parse(configJson);

        // 			const placeholderView = viewWriter.createContainerElement( 'div', {
		// 		class: 'placeholder'
		// 	} );

		// 	// Insert the placeholder name (as a text).
		// 	const divElement = viewWriter.createContainerElement( 'div', {class: 'test', Text:'teeeeee'} );
        //     //divElement.textContent ='hellooooooo'

        // if (window.Highcharts) {
        //     window.Highcharts.chart(divElement, config);
        // } else {
        //     domElement.textContent = 'Highcharts library not found.';
        // }
		// 	viewWriter.insert( viewWriter.createPositionAt( placeholderView, 0 ), divElement );

		// 	return placeholderView;

        // const domElement = domDocument.createElement( 'div' );
        // if (window.Highcharts) {
        //     window.Highcharts.chart(domElement, config);
        // } else {
        //     domElement.textContent = 'Highcharts library not found.';
        // }
        //     //         const configJson = modelElement.getAttribute('chart-config-json');
        //     // const config = JSON.parse(configJson);
        //     // window.Highcharts.chart(container, config);

        viewWriter.insert(viewWriter.createPositionAt(container, 0), uiElement);

        // // Make it a widget so it can be selected/deleted easily
        return toWidget(container, viewWriter);
    }
});

// Upcast converter: Turns incoming HTML (from saved data) back into our model element
editor.conversion.for('upcast').elementToElement({
    view: {
        name: 'div',
        classes: ['highchart-widget'] // Matches our downcast container class
    },
    model: (viewElement, { writer: modelWriter }) => {
        // Here you would extract the config from the incoming HTML if possible, 
        // otherwise return a generic highchartContainer element.
        const chartData = {
                    //chart:{"type":"bar"},
                    series: [{
                    data: [1, 2, 3],
                    type: 'pie'
                    }]
                };
        return modelWriter.createElement('highchartContainer', {
             'chart-config-json': JSON.stringify(chartData)//"{/* default config or extracted config */}"
        });
    }
});
    }
}
