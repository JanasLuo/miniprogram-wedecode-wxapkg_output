$gwx_XC_118=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_118 || [];
function gz$gwx_XC_118_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_118_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_118_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_118_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCheckboxChange'])
Z([[7],[3,'value']])
Z([[7],[3,'options']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_118_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_118_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_118=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_118=true;
var x=['./pages/chooseRegion/chooseRegion.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_118_1()
var xWAB=_mz(z,'van-checkbox-group',['bind:change',0,'value',1],[],e,s,gg)
var oXAB=_v()
_(xWAB,oXAB)
var fYAB=function(h1AB,cZAB,o2AB,gg){
var o4AB=_mz(z,'van-checkbox',['useIconSlot',-1,'name',4],[],h1AB,cZAB,gg)
_(o2AB,o4AB)
return o2AB
}
oXAB.wxXCkey=4
_2z(z,2,fYAB,e,s,gg,oXAB,'item','index','index')
_(r,xWAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_118";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_118();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/chooseRegion/chooseRegion.wxml'] = [$gwx_XC_118, './pages/chooseRegion/chooseRegion.wxml'];else __wxAppCode__['pages/chooseRegion/chooseRegion.wxml'] = $gwx_XC_118( './pages/chooseRegion/chooseRegion.wxml' );
	;__wxRoute = "pages/chooseRegion/chooseRegion";__wxRouteBegin = true;__wxAppCurrentFile__="pages/chooseRegion/chooseRegion.js";define("pages/chooseRegion/chooseRegion.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("@/request/generic-server");Page({data:{options:[],value:[],selected:[],code:""},onLoad:function(){var e=this;this.getOpenerEventChannel().on("acceptDataFromOpenerPage",(function(a){var n=a.code,t=a.value;e.setData({value:t,code:n}),e.getRegionalData()}))},getRegionalData:function(){var a=this,n=this.data.code;(0,e.reqGetRegionalInfo)({code:n}).then((function(e){var n=e.data.map((function(e){return{name:e.adName,value:e.adCode}})),t=a.data,o=t.value,i=t.selected;o.forEach((function(e){var a=n.find((function(a){return a.value===e}));a&&i.push(a)})),a.setData({options:n,selected:i})}))},onCheckboxChange:function(e){var a=this.data.options,n=e.detail,t=[];n.forEach((function(e){var n=a.find((function(a){return a.value===e}));n&&t.push(n)})),this.setData({value:n,selected:t})},onSave:function(){var e=this.data,a=e.selected,n=void 0===a?[]:a,t=e.value,o=void 0===t?[]:t;if(n.length>0){var i=this.getOpenerEventChannel();i&&i.emit&&i.emit("save",{selected:n,value:o}),wx.navigateBack()}else wx.showToast({title:"最少选择一个授课区域",icon:"none"})},onCancel:function(){var e=this.getOpenerEventChannel();e&&e.emit&&e.emit("cancel",{}),wx.navigateBack()},onShow:function(){},onHide:function(){},onUnload:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/chooseRegion/chooseRegion.js'});require("pages/chooseRegion/chooseRegion.js");