import React, { useEffect, useState } from 'react';
import { dashboardService } from '../services/dashboardService';
import styles from './EntriesPage.module.css';

const EntriesPage = () => {
    const [entries, setEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const LIMIT = 10;

    useEffect(() => {
        fetchEntries();
    }, [page]);

    const fetchEntries = async () => {
        setLoading(true);
        try {
            const data = await dashboardService.getEntries(page, LIMIT);
            // Assuming data structure: { data: [], total: 100 } or similar
            if (data.data) {
                setEntries(data.data);
                if (data.total) setTotalPages(Math.ceil(data.total / LIMIT));
            } else if (Array.isArray(data)) {
                setEntries(data);
                // No total provided, simple logic or infinite scroll assumption
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePrev = () => setPage(p => Math.max(1, p - 1));
    const handleNext = () => setPage(p => (p < totalPages ? p + 1 : p));

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3>Crowd Entries</h3>
                <span className={styles.meta}>Showing page {page} of {totalPages}</span>
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Visitor Name</th>
                            <th>Gender</th>
                            <th>Entry Time</th>
                            <th>Exit Time</th>
                            <th>Dwell Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" className={styles.loading}>Loading records...</td></tr>
                        ) : entries.length === 0 ? (
                            <tr><td colSpan="5" className={styles.empty}>No records found</td></tr>
                        ) : (
                            entries.map((entry, idx) => (
                                <tr key={idx}>
                                    <td>{entry.name || 'Unknown'}</td>
                                    <td>
                                        <span className={`${styles.badge} ${entry.gender === 'Male' ? styles.male : styles.female}`}>
                                            {entry.gender}
                                        </span>
                                    </td>
                                    <td>{new Date(entry.entryTime).toLocaleString()}</td>
                                    <td>{entry.exitTime ? new Date(entry.exitTime).toLocaleString() : '-'}</td>
                                    <td>{entry.dwellTime ? `${entry.dwellTime}m` : '-'}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className={styles.pagination}>
                <button onClick={handlePrev} disabled={page === 1}>Previous</button>
                <button onClick={handleNext} disabled={page >= totalPages}>Next</button>
            </div>
        </div>
    );
};

export default EntriesPage;
