$gwx71_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_17 || [];
function gz$gwx71_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'true'])
Z([3,'popV'])
Z([[7],[3,'tabTitleShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_17=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_17_1()
var oXI=_v()
_(r,oXI)
if(_oz(z,0,e,s,gg)){oXI.wxVkey=1
var fYI=_mz(z,'view',['catchtouchmove',1,'class',1],[],e,s,gg)
var cZI=_v()
_(fYI,cZI)
if(_oz(z,3,e,s,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
_(oXI,fYI)
}
oXI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.wxml'] = [$gwx71_XC_17, './waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.wxml'] = $gwx71_XC_17( './waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.wxml' );
	;__wxRoute = "waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.js";define("waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../waimai-mt/mt-app-adaptor.js"),e=t.Component,a=t.wx;e({properties:{show:{type:Boolean,value:!1,observer:function(t,e){t?this.createMaskAnimate(!0):this.createMaskAnimate(!1)}},title:{type:String,value:""},btnText:{type:String,value:"知道了"}},data:{show:!1,title:"",btnText:""},methods:{open:function(t){this.setData({title:t,show:!0})},selectMask:function(t){this.setData({show:!this.data.show})},selectBtn:function(t){var e=t.currentTarget.dataset.index;this.triggerEvent("didClickBtn",e),this.setData({show:!1}),this.triggerEvent("cancelBeforeUnload")},createMaskAnimate:function(t){var e=this;t?(this.setData({show:t}),this.createframeAnimate(!0)):(setTimeout((function(){e.setData({show:!1})}),300),this.createframeAnimate(!1));var i=a.createAnimation({duration:300,timingFunction:"ease-in-out",delay:0});this.maskAnimate=i,i.opacity(t?.7:0).step(),setTimeout((function(){e.setData({maskAnimate:i.export()})}),50)},createframeAnimate:function(t){var e=this,i=a.createAnimation({duration:150,timingFunction:"ease",delay:0});this.frameAnimate=i,i.opacity(t?.5:1).step(),this.setData({frameAnimate:i.export()}),setTimeout((function(){i.opacity(t?1:0).step(),e.setData({frameAnimate:i.export()})}),150)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.js'});require("waimai-mt-sub-6/sub_address/address/pages/addressModify/components/AlertDialog/AlertDialog.js");