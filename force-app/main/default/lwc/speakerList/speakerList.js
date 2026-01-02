import { LightningElement, api } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import SPEAKER_SELECTED from '@salesforce/messageChannel/SpeakerSelected__c';
import { wire } from 'lwc';

export default class SpeakerList extends LightningElement {

    @api speakers = [];

    columns = [
        { label: 'Name', fieldName: 'Name' },
        { label: 'Email', fieldName: 'Email__c', type: 'email' },
        { label: 'Speciality', fieldName: 'Speciality__c' },
        {
            type: 'button',
            typeAttributes: {
                label: 'Book Session',
                name: 'book',
                variant: 'brand'
            }
        }
    ];

    @wire(MessageContext)
    messageContext;

    handleRowAction(event) {
        const selectedSpeaker = event.detail.row;

        publish(this.messageContext, SPEAKER_SELECTED, {
            speakerId: selectedSpeaker.Id,
            speakerName: selectedSpeaker.Name,
            speciality: selectedSpeaker.Speciality__c
        });
    }
}