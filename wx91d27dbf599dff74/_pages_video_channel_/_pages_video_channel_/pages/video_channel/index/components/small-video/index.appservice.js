$gwx11_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_16 || [];
function gz$gwx11_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([[2,'?:'],[[7],[3,'isLiveCover']],[1,'live-cover-container'],[1,'small-video-container']])
Z([[7],[3,'smallVideoInfo']])
Z([[2,'||'],[[7],[3,'dongGuideDialogShow']],[[2,'!'],[[7],[3,'canShowChanelVideo']]]])
Z([[7],[3,'canShowChanelVideo']])
Z(z[3])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLiveCover']]],[[2,'==='],[[6],[[7],[3,'smallVideoInfo']],[3,'type']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_16=true;
var x=['./pages/video_channel/index/components/small-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_16_1()
var e6D=_mz(z,'view',['bindtap',0,'class',1,'data-smallvideoinfo',1],[],e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,3,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,4,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(e6D,x9D)
if(_oz(z,5,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(e6D,o0D)
if(_oz(z,6,e,s,gg)){o0D.wxVkey=1
}
b7D.wxXCkey=1
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
_(r,e6D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/small-video/index.wxml'] = [$gwx11_XC_16, './pages/video_channel/index/components/small-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/small-video/index.wxml'] = $gwx11_XC_16( './pages/video_channel/index/components/small-video/index.wxml' );
	;__wxRoute = "pages/video_channel/index/components/small-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/video_channel/index/components/small-video/index.js";define("pages/video_channel/index/components/small-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../../common/common"),d=require("../../../../../common/utils"),i=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var d in e)Object.prototype.hasOwnProperty.call(e,d)&&(o[d]=e[d]);return o.default=e,o}(require("../../../../../common/toast/toast")),t=require("../../../common/log"),n=getApp().systemInfo.SDKVersion,c={data:{canShowChanelVideo:(0,d.compareVersion)(n,"2.25.1")>=0},created:function(){},computed:{},ready:function(){var e=this.properties.smallVideoInfo;t.ZwReport.exposure({eid:1===e.type?"W_jdgwxcx_video_NoticeVideoExpo":"W_jdgwxcx_video_RecVideoExpo",eparam:{contentid:e.videoId,feedid:e.feedId}})},detached:function(){},properties:{smallVideoInfo:{type:Object,value:{}},isLiveCover:{type:Boolean},dongGuideDialogShow:{type:Boolean}},methods:{handleClick:function(e){console.log("this.data.skuinfo",this);var d=e.currentTarget.dataset.smallvideoinfo;this.data.canShowChanelVideo?t.ZwReport.click({eid:1===d.type?"W_jdgwxcx_video_NoticeVideo":"W_jdgwxcx_video_RecVideo",eparam:{contentid:d.videoId,feedid:d.feedId,status:1}}):(0,o.openChannelsActivity)({channelId:d.videoId,feedId:d.feedId},function(e,o){t.ZwReport.click({eid:1===d.type?"W_jdgwxcx_video_NoticeVideo":"W_jdgwxcx_video_RecVideo",eparam:{contentid:d.videoId,feedid:d.feedId,status:e}}),2===e&&5!=o.errCode&&i.show({icon:"none",content:"系统开小差了，请稍后试试~"})})}}};new e.JDComponent(c);
},{isPage:false,isComponent:true,currentFile:'pages/video_channel/index/components/small-video/index.js'});require("pages/video_channel/index/components/small-video/index.js");