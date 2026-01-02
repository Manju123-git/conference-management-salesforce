import { LightningElement, wire, track } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import SPEAKER_SELECTED from '@salesforce/messageChannel/SpeakerSelected__c';

import checkAvailability from '@salesforce/apex/SpeakerManagerController.checkAvailability';
import createSpeakerAssignment from '@salesforce/apex/SpeakerManagerController.createSpeakerAssignment';

export default class BookSession extends LightningElement {

    @track speakerId;
    @track speakerName;
    @track speciality;
    @track sessionDate;

    @track speakerSelected = false;
    @track disableCreate = true;

    today = new Date().toISOString().split('T')[0];

    @wire(MessageContext)
    messageContext;

    connectedCallback() {
        subscribe(
            this.messageContext,
            SPEAKER_SELECTED,
            (message) => this.handleSpeakerSelected(message)
        );
    }

    handleSpeakerSelected(message) {
        this.speakerId = message.speakerId;
        this.speakerName = message.speakerName;
        this.speciality = message.speciality;
        this.speakerSelected = true;
        this.disableCreate = true;
    }

    handleDateChange(event) {
        this.sessionDate = event.target.value;
        this.disableCreate = true;
    }

    checkAvailability() {
        checkAvailability({
            speakerId: this.speakerId,
            sessionDate: this.sessionDate
        })
        .then(result => {
            if (result) {
                this.disableCreate = false;
                alert('Speaker is available');
            } else {
                alert('Slot is already booked, try another date');
            }
        })
        .catch(error => {
            console.error(error);
        });
    }

    createAssignment() {
        createSpeakerAssignment({
            speakerId: this.speakerId,
            sessionId: null
        })
        .then(() => {
            alert('Speaker Assignment created successfully');
            this.disableCreate = true;
        })
        .catch(error => {
            console.error(error);
        });
    }
}