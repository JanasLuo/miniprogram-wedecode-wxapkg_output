$gwx73_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_11 || [];
function gz$gwx73_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_11=true;
var x=['./pages/marketing/lucky-coming/components/retainModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_11_1()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxml'] = [$gwx73_XC_11, './pages/marketing/lucky-coming/components/retainModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxml'] = $gwx73_XC_11( './pages/marketing/lucky-coming/components/retainModal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/retainModal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/retainModal/modal.js";define("pages/marketing/lucky-coming/components/retainModal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../utils/log.js"),i=require("../../utils/api.js");new e.JDComponent({properties:{show:{type:Boolean,value:!1},bgImg:{type:String,value:""},type:{type:String,value:""}},behaviors:[],data:{display:!1,enter:!1},observers:{show:function(e){e?(t.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_staywindowExpo"}),this.setData({display:!0,enter:!0})):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{closePanel:(0,i.throttle)(function(){t.ZwReport.click({eid:"W_jdgwxcx_bocaigame_staywindow"}),this.triggerEvent("confirm"),this.setData({enter:!1}),"home"===this.data.type?this.$goto("/pages/index/index"):"back"===this.data.type&&wx.navigateBack()}),onTransitionend:function(e){this.data.enter||(this.setData({display:!1}),this.triggerEvent("closed"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/retainModal/modal.js'});require("pages/marketing/lucky-coming/components/retainModal/modal.js");