$gwx97_XC_55=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_55 || [];
function gz$gwx97_XC_55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'train-list-page'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'filterTrain']],[3,'length']]]])
Z([[7],[3,'filterTrain']])
Z([3,'index'])
Z([3,'selectTrainHandler'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_55_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_55=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_55=true;
var x=['./train/pages/grab-select-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_55_1()
var hCL=_n('view')
_rz(z,hCL,'class',0,e,s,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,1,e,s,gg)){oDL.wxVkey=1
var cEL=_v()
_(oDL,cEL)
var oFL=function(aHL,lGL,tIL,gg){
var bKL=_mz(z,'train-item',['bind:selectTrainHandler',4,'train',1],[],aHL,lGL,gg)
_(tIL,bKL)
return tIL
}
cEL.wxXCkey=4
_2z(z,2,oFL,e,s,gg,cEL,'item','index','index')
}
else{oDL.wxVkey=2
}
oDL.wxXCkey=1
oDL.wxXCkey=3
_(r,hCL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_55";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_55();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-select-train/index.wxml'] = [$gwx97_XC_55, './train/pages/grab-select-train/index.wxml'];else __wxAppCode__['train/pages/grab-select-train/index.wxml'] = $gwx97_XC_55( './train/pages/grab-select-train/index.wxml' );
	;__wxRoute = "train/pages/grab-select-train/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-select-train/index.js";define("train/pages/grab-select-train/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../common/request"),i=t(require("../../common/storage")),a=require("../../common/types"),r=t(require("../../common/lx")),n=t(require("../../utils/owlPage")),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,n.default)({data:{filterSortEarly:!0,gcdSelected:!1,trainDataList:[],filterTrain:[]},onLoad:function(t){var i=this,a=[];if("string"==typeof t.selectedTrains)try{a=JSON.parse(t.selectedTrains)}catch(t){return}var r="true"===t.isStudent;this.setData({trainDataList:[],filterSortEarly:!0,gcdSelected:!1}),e.trainNetWork.post("/qiangpiao/show/trainMsg",{from_station_telecode:t.fromStationTelecode,to_station_telecode:t.toStationTelecode,start_dates:t.startDates,optionalDates:t.optionalDates,isStudent:r},{showBusinessError:!1}).then((function(t){var e=t.trainList.map((function(t){return{arriveTime:t.arriveTime,diffDay:t.diffDay,fromStationName:t.fromStationName,fromStationTelecode:t.fromStationTelecode,minTicketPrice:t.minTicketPrice,runTime:i.formatterRuntime(t.runTime),startTime:t.startTime,toStationName:t.toStationName,toStationTelecode:t.toStationTelecode,trainCode:t.trainCode,seats:t.seats,controlDay:t.controlDay,saleTime:t.saleTime}}));e.forEach((function(t){i.isTrainListIncludeTrain(a,t)&&(t.isChecked=!0)}));var r=e.filter((function(t){return i.isTrainListIncludeTrain(a,t)})),n=e.filter((function(t){return!i.isTrainListIncludeTrain(a,t)}));i.setData({trainDataList:e,filterTrain:i.sortTrainListByTime(r,i.data.filterSortEarly).concat(i.sortTrainListByTime(n,i.data.filterSortEarly)).filter((function(t){return!i.data.gcdSelected||["G","C","D"].indexOf(t.trainCode[0])>-1}))})})).catch((function(){return i.setData({trainDataList:[]})}))},onShow:function(){r.default.pageView("c_xh2zril0",{},{category:"traffic"})},onUnload:function(){r.default.moduleClick("b_ot891a1y")},saveSelectTrain:function(){var t=this.data.trainDataList.filter((function(t){return t.isChecked}));i.default.set(a.INDEX_STORE.SELECTED_TRAIN_LIST,t),o.navigateBack()},changeEarlyFilter:function(){var t=!this.data.filterSortEarly;this.setData({filterSortEarly:t,filterTrain:this.getFilterTrain(t,this.data.gcdSelected)})},changeGcdFilter:function(){var t=!this.data.gcdSelected;this.setData({gcdSelected:t,filterTrain:this.getFilterTrain(this.data.filterSortEarly,t)})},getFilterTrain:function(t,e){var i=this.sortTrainListByTime(this.data.trainDataList,t);return e?i.filter((function(t){return["G","C","D"].indexOf(t.trainCode[0])>-1})):i},selectTrainHandler:function(t){var e=this,i=t.detail,a=(this.data.trainDataList||[]).map((function(t){return e.isTrainSame(t,i)&&(t.isChecked=!t.isChecked),t}));this.setData({trainDataList:a,filterTrain:this.data.filterTrain})},formatterRuntime:function(t){if(t){var e=t.split(":");if(e&&2===e.length)return e[0]<=0?"".concat(e[1],"分"):"".concat(e[0],"时").concat(e[1],"分")}return""},isTrainSame:function(t,e){return t.fromStationTelecode===e.fromStationTelecode&&t.trainCode===e.trainCode&&t.toStationTelecode===e.toStationTelecode},isTrainListIncludeTrain:function(t,e){var i=this;return t.some((function(t){return i.isTrainSame(t,e)}))},sortTrainListByTime:function(t,e){return t.sort((function(t,i){return e?t.startTime.replace(":",".")-i.startTime.replace(":","."):i.startTime.replace(":",".")-t.startTime.replace(":",".")}))}},s);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-select-train/index.js'});require("train/pages/grab-select-train/index.js");