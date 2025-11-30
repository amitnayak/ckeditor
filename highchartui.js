import { Plugin } from 'ckeditor5';
import { ButtonView } from 'ckeditor5';
// You would need to create a Modal/Form view to configure the Highchart options
// import HighchartModalView from './highchartmodalview'; 

export default class HighchartUI extends Plugin {
//     init() {
//         const editor = this.editor;
        
//         // Register the toolbar button
//         editor.ui.componentFactory.add( 'insertHighchart', () => {
//             const button = new ButtonView();
//             button.set( {
//                 label: 'Insert Highchart',
//                 withText: true,
//                 // Add an icon if you have one
//             } );

//             // When the button is clicked, execute a command (defined in highchartediting.js)
//             button.on( 'execute', () => {
//                 // Here you would typically open a modal/sidebar
//                 // to get chart data/options from the user.
//                 const chartData = {
//                     series: [{
//                     data: [1, 2, 3],
//                     type: 'line'
//                     }]
//                 };
//                 //{ /* ... highcharts config ... */ }; 
//                 //editor.execute( 'insertHighchartCommand', chartData );
//                 //                 editor.model.change( writer => {
//                 //     const highchartElement = writer.createElement( 'highchart', {
//                 //         'data-chart-config': JSON.stringify(chartData)
//                 //     } );
//                 //     editor.model.insertContent( highchartElement );
//                 // } );
//                 this._insertHighchart(editor);
//             } );

//             return button;
//         } );
//     }

//     _insertHighchart(editor) {
//     const chartContainer = document.createElement('div');
//     chartContainer.style.width = '600px';
//     chartContainer.style.height = '400px';
//     // Append temporarily or use JSDOM if needed

//     Highcharts.chart(chartContainer, {
//         chart: { type: 'bar' },
//         title: { text: 'My Chart' },
//         series: [{ data: [1, 2, 3] }]
//     });

//     const chartHtml = chartContainer.innerHTML;
//      editor.execute('htmlEmbed', chartHtml);

//     // editor.model.change(writer => {
//     //     const viewFragment = editor.data.processor.toView(chartHtml);
//     //     const modelFragment = editor.data.toModel(viewFragment);
//     //     editor.model.insertContent(modelFragment, editor.model.document.selection);
//     // });

//     // Optionally, convert SVG to image for better compatibility
// }
init() {
        const editor = this.editor;
        editor.ui.componentFactory.add('insertHighchart', locale => {
            const button = new ButtonView(locale);
            button.set({ label: 'Insert Highchart Widget', tooltip: true, withText: true });
            

            button.on('execute', () => {
                // When clicked, insert our model element with configuration
                editor.model.change(writer => {
                                    const chartData = {
                    //chart:{"type":"bar"},
                    series: [{
                    data: [1, 2, 3],
                    type: 'pie'
                    }]
                };
                    const chartElement = writer.createElement('highchartContainer', {
                        'chart-config-json': JSON.stringify(chartData)//{ /* Default Highcharts config */ })
                    });
                    editor.model.insertContent(chartElement, editor.model.document.selection);
                });
            });
            return button;
        });
    }
}
