import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import courses from '../data/courses.json';
import { FaLock, FaCreditCard } from 'react-icons/fa';

const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === parseInt(id));
  const [loading, setLoading] = useState(false);

  if (!course) return <div className="container">Course not found</div>;

  const handlePurchase = () => {
    setLoading(true);
    setTimeout(() => {
      const savedIds = JSON.parse(localStorage.getItem('myCourses')) || [];
      if (!savedIds.includes(course.id)) {
        localStorage.setItem('myCourses', JSON.stringify([...savedIds, course.id]));
      }
      setLoading(false);
      alert('Purchase Successful! Course added to your library.');
      navigate('/my-courses');
    }, 2000);
  };

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Secure <span className="gradient-text">Checkout</span></h1>
      
      <div className="glass" style={{ padding: '3rem', borderRadius: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem' }}>{course.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Instructor: {course.instructor}</p>
          </div>
          <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>$49.99</p>
        </div>

        <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div className="glass" style={{ padding: '1rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <FaCreditCard style={{ color: 'var(--primary)' }} />
            <input type="text" placeholder="Card Number" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', flex: 1 }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="glass" style={{ padding: '1rem', borderRadius: '1rem' }}>
              <input type="text" placeholder="MM/YY" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%' }} />
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: '1rem' }}>
              <input type="text" placeholder="CVC" style={{ background: 'none', border: 'none', color: 'white', outline: 'none', width: '100%' }} />
            </div>
          </div>
        </div>

        <button 
          onClick={handlePurchase}
          disabled={loading}
          style={{
            width: '100%',
            padding: '1.25rem',
            borderRadius: '1.25rem',
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            color: 'white',
            fontWeight: '800',
            fontSize: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            opacity: loading ? 0.7 : 1,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
        >
          {loading ? 'Processing...' : <><FaLock /> Complete Purchase</>}
        </button>
        
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          Your transaction is secured with 256-bit SSL encryption.
        </p>
      </div>
    </div>
  );
};

export default Checkout;
