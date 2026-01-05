function AppRow() {
  return <div class="row">
          <div class="col-6">
            <input type="text" placeholder="Enter todo here" />
          </div>

          <div class="col-4">
            <input type="date" placeholder="DD/MM/YYYY" />
          </div>

          <div class="col-2">
            <button type="button" class="btn btn-success">
              Add
            </button>
          </div>
        </div>
}
export default AppRow;