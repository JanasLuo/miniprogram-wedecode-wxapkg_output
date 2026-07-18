$gwx_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];
function gz$gwx_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChange'])
Z([3,'onColumnChange'])
Z([3,'multiSelector'])
Z([[7],[3,'range']])
Z([[7],[3,'rangeKey']])
Z([[7],[3,'multiIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_5=true;
var x=['./components/Area/Area.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_5_1()
var bUB=_mz(z,'picker',['bindchange',0,'bindcolumnchange',1,'mode',1,'range',2,'rangeKey',3,'value',4],[],e,s,gg)
var oVB=_n('slot')
_(bUB,oVB)
_(r,bUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/Area/Area.wxml'] = [$gwx_XC_5, './components/Area/Area.wxml'];else __wxAppCode__['components/Area/Area.wxml'] = $gwx_XC_5( './components/Area/Area.wxml' );
	;__wxRoute = "components/Area/Area";__wxRouteBegin = true;__wxAppCurrentFile__="components/Area/Area.js";define("components/Area/Area.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty"),t=require("@/request/generic-server");Component({properties:{value:String},observers:{"value, dataSource":function(t){var a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];function i(e,t){for(var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:[],n=0;n<e.length;n++){if(a.push(n),e[n].adCode===t)return{indexes:a};if(e[n].childList){var r=i(e[n].childList,t,a.slice());if(r.indexes.length>0)return r;a.pop()}else a.pop()}return{indexes:[]}}var n=i(a,t),r=n.indexes;r=r.length>0?r:[0,0],this.setData(e(e({},"range[1]",this.city_list?this.city_list[r[0]]:[]),"multiIndex",r))}},province_list:[],city_list:[],data:{dataSource:[],multiIndex:[0,0],range:[],rangeKey:"adName"},lifetimes:{attached:function(){this.getAreaData()}},methods:{setDefaultMultiIndex:function(){},onChange:function(e){var t=e.detail.value,a=this.data.range;console.log({code:[a[0][t[0]].adCode,a[1][t[1]].adCode],value:[a[0][t[0]].adName,a[1][t[1]].adName]}),this.triggerEvent("change",{code:[a[0][t[0]].adCode,a[1][t[1]].adCode],value:[a[0][t[0]].adName,a[1][t[1]].adName]})},onColumnChange:function(t){var a=t.detail,i=a.column,n=a.value;if(0===i){var r=i+1;this.setData(e(e({},"range["+r+"]",this.city_list[n]),"multiIndex",[n,0]))}},getAreaData:function(){var e=this;(0,t.reqGetProvinceAndCityList)().then((function(t){var a=t.data,i=e.data.multiIndex;e.province_list=a.map((function(e){return{adName:e.adName,adCode:e.adCode}})),e.city_list=a.map((function(e){return e.childList.map((function(e){return{adName:e.adName,adCode:e.adCode}}))})),e.setData({range:[e.province_list,e.city_list[i[1]]],dataSource:a})}))}}});
},{isPage:false,isComponent:true,currentFile:'components/Area/Area.js'});require("components/Area/Area.js");