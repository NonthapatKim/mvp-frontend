export type EventSession = {
    session_id: string;
    start_time: string; 
};

export type EventTicketType = {
    ticket_type_id: string;
    event_id: string;
    type_name: string;
    price: string;
    quantity: string;
}

export type Event = {
    event_id: string;
    event_type_id: string;
    event_name: string;
    event_image_url: string;
    event_artist: string;
    event_venue: string;
    sessions: EventSession[];
    ticket_types: EventTicketType[];
};