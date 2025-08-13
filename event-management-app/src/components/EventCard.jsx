import React, { useState } from 'react';
import { Card, Button, Modal } from 'react-bootstrap';
import RSVPForm from './RSVPForm.jsx';

const EventCard = ({ event }) => {
  const [showRSVP, setShowRSVP] = useState(false);

  const handleClose = () => setShowRSVP(false);
  const handleShow = () => setShowRSVP(true);

  return (
    <>
      <Card className="mb-3">
        <Card.Body>
          <Card.Title>{event.title}</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            {new Date(event.date).toLocaleDateString()}
          </Card.Subtitle>
          <Card.Text>{event.description}</Card.Text>
          <Button variant="primary" onClick={handleShow}>
            RSVP
          </Button>
        </Card.Body>
      </Card>

      <Modal show={showRSVP} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>RSVP for {event.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <RSVPForm eventTitle={event.title} onClose={handleClose} />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default EventCard;
