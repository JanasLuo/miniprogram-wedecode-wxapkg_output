$gwx11_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_12 || [];
function gz$gwx11_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canShowChanelLive']])
Z([3,'handleClick'])
Z([3,'video-container'])
Z([[7],[3,'liveInfo']])
Z([[2,'!'],[[7],[3,'canShowChanelLive']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_12=true;
var x=['./pages/video_channel/index/components/living-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_12_1()
var oHC=_n('view')
var lIC=_v()
_(oHC,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
}
else{lIC.wxVkey=2
var aJC=_mz(z,'view',['bindtap',1,'class',1,'data-liveinfo',2],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,4,e,s,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
_(lIC,aJC)
}
lIC.wxXCkey=1
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/living-video/index.wxml'] = [$gwx11_XC_12, './pages/video_channel/index/components/living-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/living-video/index.wxml'] = $gwx11_XC_12( './pages/video_channel/index/components/living-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/living-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/living-video/index.js";define("pages/video_channel/index/components/living-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),n=require("../../../common/common"),o=require("../../../../../common/utils"),i=require("../../../common/log"),t=getApp().systemInfo.SDKVersion,r={data:{canShowChanelLive:(0,o.compareVersion)(t,"2.29.0")>=0},created:function(){},ready:function(){var e=this.properties.liveInfo;i.ZwReport.exposure({eid:"W_jdgwxcx_video_LiveCardExpo",page_no:"3600",eparam:{contentid:e.channelId}})},detached:function(){},computed:{canShowChanelLive:function(){return console.log("currentVersion---",t,(0,o.compareVersion)(t,"2.29.0")),(0,o.compareVersion)(t,"2.29.0")>=0}},properties:{liveInfo:{type:Object,value:{}}},methods:{handleClick:function(e){var o=e.currentTarget.dataset.liveinfo;console.log("---this.liveInfo---",o),(0,n.openLive)(o,function(e){i.ZwReport.click({eid:"W_jdgwxcx_video_LiveCard",eparam:{contentid:o.channelId,status:e}})})},handleChannelClick:function(e){var n=e.currentTarget.dataset.liveinfo;i.ZwReport.click({eid:"W_jdgwxcx_video_LiveCard",eparam:{contentid:n.channelId,status:1}})}}};new e.JDComponent(r);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/living-video/index.js'});require("pages/video_channel/index/components/living-video/index.js");