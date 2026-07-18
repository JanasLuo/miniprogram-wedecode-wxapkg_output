$gwx46_XC_113=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_113 || [];
function gz$gwx46_XC_113_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_113_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_113_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_113_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'top'])
Z([1,false])
Z([[7],[3,'isPopupShow']])
Z([3,'onMask'])
Z([3,'anim-view'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_113_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_113_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_113=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_113=true;
var x=['./pepper/pages/order/pages/createReservation/components/regionPicker/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_113_1()
var h7AC=_mz(z,'popup',['animType',0,'isDisableMove',1,'isPopupShow',1],[],e,s,gg)
var o8AC=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var c9AC=_n('safeAreaView')
_(o8AC,c9AC)
_(h7AC,o8AC)
_(r,h7AC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_113";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_113();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/order/pages/createReservation/components/regionPicker/index.wxml'] = [$gwx46_XC_113, './pepper/pages/order/pages/createReservation/components/regionPicker/index.wxml'];else __wxAppCode__['pepper/pages/order/pages/createReservation/components/regionPicker/index.wxml'] = $gwx46_XC_113( './pepper/pages/order/pages/createReservation/components/regionPicker/index.wxml' );
	;__wxRoute = "pepper/pages/order/pages/createReservation/components/regionPicker/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/order/pages/createReservation/components/regionPicker/index.js";define("pepper/pages/order/pages/createReservation/components/regionPicker/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(0,require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../../services/order"));!function(e){e[e.cityType=1]="cityType",e[e.areaType=2]="areaType"}(e||(e={})),Component({properties:{isPopupShow:{type:Boolean,value:!1}},data:{provincesList:[],cityList:[],areaList:[],regionPickerValue:[0,0,0]},lifetimes:{attached:function(){var i=this;this.currentValue=[0,0,0],t.default.getProvinces().then((function(t){i.setData({provincesList:t}),i.getGisSub({id:t[0].id,type:e.cityType})})).finally((function(){}))}},methods:{currentValue:[0,0,0],getGisSub:function(i){var a=this,r=i.id,n=i.type;t.default.getGisSub({id:r}).then((function(t){if(n===e.cityType){a.setData({cityList:t});var i=a.data.regionPickerValue[1];(null==t?void 0:t.length)>i?a.getGisSub({id:t[i].id,type:e.areaType}):a.getGisSub({id:t[0].id,type:e.areaType})}n===e.areaType&&a.setData({areaList:t})}))},onMask:function(){this.close()},close:function(){this.triggerEvent("onPickerClose")},confirm:function(){var e=this.getCurrentRegion();this.triggerEvent("onPickerSelected",e)},getCurrentRegion:function(){var e=this.data,t=e.provincesList,i=e.cityList,a=e.areaList;return{provincesName:t[this.currentValue[0]],cityName:i[this.currentValue[1]],areaName:a[this.currentValue[2]]}},bindChange:function(t){console.log("bindChange",t.detail.value);var i=t.detail.value,a=i[0],r=i[1],n=i[2];if(this.currentValue[0]!==a){this.currentValue[0]=a;var s=this.data.provincesList;this.getGisSub({id:s[a].id,type:e.cityType})}if(this.currentValue[1]!==r){this.currentValue[1]=r;var u=this.data.cityList;this.getGisSub({id:u[r].id,type:e.areaType})}this.currentValue[2]!==n&&(this.currentValue[2]=n),this.setData({regionPickerValue:this.currentValue})},catchtap:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/order/pages/createReservation/components/regionPicker/index.js'});require("pepper/pages/order/pages/createReservation/components/regionPicker/index.js");