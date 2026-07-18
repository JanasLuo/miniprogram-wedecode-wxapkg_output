$gwx11_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_28 || [];
function gz$gwx11_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'true'])
Z([3,'bottom'])
Z([[6],[[7],[3,'popupInfo']],[3,'visible']])
Z(z[2])
Z([3,'onPopupCloseClick'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_28=true;
var x=['./pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_28_1()
var e2H=_mz(z,'popup',['noClose',0,'positionType',1,'show',1],[],e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,3,e,s,gg)){b3H.wxVkey=1
var o4H=_n('exchange-history')
_rz(z,o4H,'bindclose',4,e,s,gg)
_(b3H,o4H)
}
b3H.wxXCkey=1
b3H.wxXCkey=3
_(r,e2H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'] = [$gwx11_XC_28, './pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'] = $gwx11_XC_28( './pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml' );
	;__wxRoute = "pages/video_channel/interact-task/components/rule-reward/rule-reward";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/interact-task/components/rule-reward/rule-reward.js";define("pages/video_channel/interact-task/components/rule-reward/rule-reward.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../../bases/component.js"),e=require("./../../../../../common/utils"),i=require("../../../common/log");new o.JDComponent({properties:{},behaviors:[],data:{popupInfo:{visible:!1}},observers:{},created:function(){this.onClickRule=(0,e.throttle)(this.onClickRule,1200),this.onMyRewardClick=(0,e.throttle)(this.onMyRewardClick,1200),this.onPopupCloseClick=(0,e.throttle)(this.onPopupCloseClick,1200)},methods:{onClickRule:function(){this._logClickRule(),this.$goto("https://wq.jd.com/webportal/event/33702")},onMyRewardClick:function(){i.ZwReport.click({eid:"W_jdgwxcx_VideoMission_record",pageId:"W_jdgwxcx_VideoMission",eparam:{}}),this.setData({popupInfo:{visible:!0}})},onPopupCloseClick:function(){this.setData({popupInfo:{visible:!1}})},_logClickRule:function(){i.ZwReport.click({eid:"W_jdgwxcx_video_Rule",pageId:"W_jdgwxcx_VideoMission",eparam:{}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/interact-task/components/rule-reward/rule-reward.js'});require("pages/video_channel/interact-task/components/rule-reward/rule-reward.js");