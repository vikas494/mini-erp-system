import { useState, useEffect } from 'react';
import { Plus, Clock, AlertCircle, CheckCircle2, LayoutTemplate } from 'lucide-react';
import api from '../services/api';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    deadline: '',
    project: '', // Will hold the Project ID
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      // Fetch both tasks and projects in parallel for maximum speed
      const [taskRes, projectRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/projects')
      ]);
      setTasks(taskRes.data);
      setProjects(projectRes.data);
    } catch (err) {
      setError('Failed to fetch data. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', formData);
      fetchData(); // Refresh board
      setIsModalOpen(false);
      setFormData({ title: '', description: '', priority: 'Medium', deadline: '', project: '' });
    } catch (err) {
      console.error('Error creating task:', err);
      alert('Failed to create task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      // Optimistic UI update (makes it feel instant)
      setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
      
      // Actual API call
      await api.put(`/tasks/${taskId}/status`, { status: newStatus });
    } catch (err) {
      console.error('Error updating status:', err);
      fetchData(); // Revert on failure
    }
  };

  // Helper to group tasks by status for the Kanban board
  const getTasksByStatus = (status) => tasks.filter(task => task.status === status);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const KanbanColumn = ({ title, status, icon: Icon, colorClass }) => (
    <div className="flex flex-col bg-gray-50/50 rounded-xl border border-gray-200 p-4 min-h-[500px]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 flex items-center">
          <Icon className={`w-5 h-5 mr-2 ${colorClass}`} />
          {title}
        </h3>
        <span className="bg-gray-200 text-gray-700 py-0.5 px-2.5 rounded-full text-xs font-medium">
          {getTasksByStatus(status).length}
        </span>
      </div>
      
      <div className="space-y-3">
        {getTasksByStatus(status).map(task => (
          <div key={task._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-sm ${
                task.priority === 'High' ? 'bg-red-50 text-red-700' : 
                task.priority === 'Medium' ? 'bg-yellow-50 text-yellow-700' : 'bg-blue-50 text-blue-700'
              }`}>
                {task.priority}
              </span>
              
              {/* Dynamic Status Changer dropdown */}
              <select 
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
                className="text-xs bg-gray-50 border-gray-200 rounded text-gray-600 outline-none cursor-pointer"
              >
                <option value="Todo">Todo</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
            
            <h4 className="font-medium text-gray-900 text-sm mb-1">{task.title}</h4>
            <p className="text-gray-500 text-xs mb-3 line-clamp-2">{task.description}</p>
            
            <div className="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
              <span className="truncate max-w-[120px] font-medium text-blue-600">
                {task.project?.name || 'Unassigned'}
              </span>
              <span className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {formatDate(task.deadline)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Task Board</h1>
          <p className="mt-1 text-sm text-gray-500">Track and update project tasks.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          New Task
        </button>
      </div>

      {error && <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>}

      {isLoading ? (
        <div className="p-8 text-center text-gray-500">Loading board...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KanbanColumn title="To Do" status="Todo" icon={LayoutTemplate} colorClass="text-gray-500" />
          <KanbanColumn title="In Progress" status="In Progress" icon={Clock} colorClass="text-yellow-500" />
          <KanbanColumn title="Done" status="Done" icon={CheckCircle2} colorClass="text-green-500" />
        </div>
      )}

      {/* Create Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left shadow-xl transition-all">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Create New Task</h3>
              
              <form onSubmit={handleCreateTask} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
                  <input type="text" required className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-600" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea required rows="2" className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-600 resize-none" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-600" value={formData.priority} onChange={(e) => setFormData({...formData, priority: e.target.value})}>
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                    <input type="date" required className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-600" value={formData.deadline} onChange={(e) => setFormData({...formData, deadline: e.target.value})} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Link to Project</label>
                  <select required className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-600" value={formData.project} onChange={(e) => setFormData({...formData, project: e.target.value})}>
                    <option value="">Select a project...</option>
                    {projects.map(p => (
                      <option key={p._id} value={p._id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">Create Task</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;