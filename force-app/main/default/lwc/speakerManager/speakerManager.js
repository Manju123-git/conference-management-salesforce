import { LightningElement, track } from 'lwc';

export default class SpeakerManager extends LightningElement {

    @track speakers = [];

    handleSpeakersFound(event) {
        this.speakers = event.detail;
    }
}