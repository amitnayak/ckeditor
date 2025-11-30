import { Plugin } from 'ckeditor5';
import HighchartUI from './highchartui';
import HighchartEditing from './highchartediting';

export default class HighchartPlugin extends Plugin {
    static get requires() {
        // Requires the UI and Editing parts of the plugin
        return [ HighchartUI, HighchartEditing ];
    }
}
