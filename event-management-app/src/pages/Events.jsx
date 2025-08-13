import React, { useState } from 'react';
import EventCard from '../components/EventCard.jsx';
import { Button, Form, Modal } from 'react-bootstrap';

const Events = () => {
  // Initial dummy events
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'React Workshop',
      date: '2025-08-01',
      description: 'A workshop on React basics and hooks.',
    },
    {
      id: 2,
      title: 'JavaScript Conference',
      date: '2025-08-15',
      description: 'Annual JS conference with talks and networking.',
    },
    {
      id: 3,
      title: 'CSS Masterclass',
      date: '2025-09-05',
      description: 'Deep dive into CSS Grid and Flexbox.',
    },
  ]);

  const [filterDate, setFilterDate] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    description: '',
  });

  // Filter events by selected date
  const filteredEvents = filterDate
    ? events.filter((e) => e.date === filterDate)
    : events;

  // Open/Close modal
  const handleShow = () => setShowModal(true);
  const handleClose = () => {
    setShowModal(false);
    setNewEvent({ title: '', date: '', description: '' });
  };

  // Handle form input change
  const handleChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  // Add new event
  const handleAddEvent = (e) => {
    e.preventDefault();
    const newId = events.length + 1;
    setEvents([...events, { id: newId, ...newEvent }]);
    handleClose();
  };

  return (
    <div className="p-4">
      <h2>Upcoming Events</h2>

      {/* Filter */}
      <Form.Group className="mb-3" style={{ maxWidth: '300px' }}>
        <Form.Label>Filter by Date:</Form.Label>
        <Form.Control
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
        />
        <Button variant="secondary" className="mt-2" onClick={() => setFilterDate('')}>
          Clear Filter
        </Button>
      </Form.Group>

      {/* Add Event Button */}
      <Button variant="primary" className="mb-4" onClick={handleShow}>
        + Add New Event
      </Button>

      {/* Events List */}
      {filteredEvents.length ? (
        filteredEvents.map((event) => <EventCard key={event.id} event={event} />)
      ) : (
        <p>No events found for selected date.</p>
      )}

      {/* Add Event Modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Event</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddEvent}>
            <Form.Group className="mb-3">
              <Form.Label>Event Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={newEvent.title}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                name="date"
                value={newEvent.date}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={newEvent.description}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button variant="success" type="submit">
              Save Event
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Events;
