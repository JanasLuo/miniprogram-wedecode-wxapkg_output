$gwx30_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_1 || [];
function gz$gwx30_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'dialog_cn'])
Z([[7],[3,'title']])
Z([[7],[3,'showClose']])
Z([[7],[3,'showBottomMask']])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_1=true;
var x=['./pages/common-components/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_1_1()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',1,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,2,e,s,gg)){o6.wxVkey=1
var h9=_v()
_(o6,h9)
if(_oz(z,3,e,s,gg)){h9.wxVkey=1
}
h9.wxXCkey=1
}
var o0=_n('slot')
_(x5,o0)
var f7=_v()
_(x5,f7)
if(_oz(z,4,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(x5,c8)
if(_oz(z,5,e,s,gg)){c8.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(o4,x5)
}
o4.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common-components/dialog/dialog.wxml'] = [$gwx30_XC_1, './pages/common-components/dialog/dialog.wxml'];else __wxAppCode__['pages/common-components/dialog/dialog.wxml'] = $gwx30_XC_1( './pages/common-components/dialog/dialog.wxml' );
	;__wxRoute = "pages/common-components/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common-components/dialog/dialog.js";define("pages/common-components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../bases/component.js").JDComponent)({properties:{show:{type:Boolean,value:!1},title:{type:String,value:""},cancelText:{type:String,value:"取消"},confirmText:{type:String,value:"确认"},cancelTextColor:{type:String,value:"#333333"},confirmTextColor:{type:String,value:"#E93B3D"},showClose:{type:Boolean,value:!1},showCancel:{type:Boolean,value:!1},enableCancel:{type:Boolean,value:!0},enableConfirm:{type:Boolean,value:!0},moreButtons:{type:Array,value:[]},dialogContentStyle:{type:String,value:""}},data:{showBottomMask:!1},methods:{_cancelTap:function(){this.setData({show:!1}),this.triggerEvent("dialogcancel")},_confirmTap:function(){this.setData({show:!1}),this.triggerEvent("dialogconfirm")},_moreButtonTap:function(t){var e=t.currentTarget.dataset.index;this.setData({show:!1}),this.triggerEvent("dialogmorebtnstap",e)},_closeTap:function(){this.setData({show:!1}),this.triggerEvent("dialogclosebtntap")},_showMask:function(){var t=this,e=this.createSelectorQuery().in(this).select(".dialog_content");e&&e.boundingClientRect(function(e){e&&e.height>=220&&t.setData({showBottomMask:!0})}).exec()}},ready:function(){this._showMask()}});
},{isPage:false,isComponent:true,currentFile:'pages/common-components/dialog/dialog.js'});require("pages/common-components/dialog/dialog.js");