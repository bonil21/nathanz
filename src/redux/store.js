import createAppStore from '../app/reducers';
import rootSaga from '../app/sagas';

const { store, persistor, runSaga } = createAppStore();

runSaga(rootSaga);

export { persistor };
export default store;

