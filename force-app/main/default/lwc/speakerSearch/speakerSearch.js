import { LightningElement, track } from 'lwc';
import searchSpeakers from '@salesforce/apex/SpeakerManagerController.searchSpeakers';

export default class SpeakerSearch extends LightningElement {

    // Input fields
    @track speakerName = '';
    @track speciality = '';

    // Result list
    @track speakers = [];

    // Picklist options for Speciality
    get specialityOptions() {
        return [
            { label: 'All', value: '' },
            { label: 'Apex', value: 'Apex' },
            { label: 'LWC', value: 'LWC' },
            { label: 'Integrations', value: 'Integrations' },
            { label: 'Architecture', value: 'Architecture' }
        ];
    }

    // Handle speaker name input
    handleNameChange(event) {
        this.speakerName = event.target.value;
    }

    // Handle speciality selection
    handleSpecialityChange(event) {
        this.speciality = event.detail.value;
    }

    // Search speakers using Apex
    handleSearch() {
        searchSpeakers({
            speakerName: this.speakerName,
            speciality: this.speciality
        })
        .then(result => {
            // Store result locally
            this.speakers = result;

            // Dispatch event to parent component (speakerManager)
            this.dispatchEvent(
                new CustomEvent('speakersfound', {
                    detail: result
                })
            );
        })
        .catch(error => {
            console.error('Error while searching speakers:', error);
        });
    }
}