$gwx83_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_28 || [];
function gz$gwx83_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'targetNum']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_28=true;
var x=['./pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_28_1()
var lSG=_v()
_(r,lSG)
if(_oz(z,0,e,s,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'] = [$gwx83_XC_28, './pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/thumbUp/index.wxml'] = $gwx83_XC_28( './pages/jd_live/components/liveRoom/live/thumbUp/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/thumbUp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/thumbUp/index.js";define("pages/jd_live/components/liveRoom/live/thumbUp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=require("../../../../../../bases/component"),a=require("../../../../utils/common"),i=t(require("../../../../utils/configUtils")),u=t(require("../../../../utils/jumpBubble")),b=require("../../../../utils/webSocket"),l=t(require("../../../../self_npm/miniprogram-computed/index"));new e.JDComponent({behaviors:[l.default],properties:{live:{type:Object,value:{}},show:{type:Boolean,value:!0},thumbUpNum:{type:Number,value:0}},data:{bubble:{dom:"",bubbleNum:0},thumbUpAnimation:null,targetNum:0,interval:null,initFlag:!1,canvasHeight:270},watch:{show:function(t){t?this.initJumpBubble():this.setData({"bubble.bubbleNum":this.data.targetNum})},thumbUpNum:function(t){t&&this.pushBubble(t)}},attached:function(){var t=wx.getSystemInfoSync().safeArea,e=(void 0===t?{}:t).bottom,a=e?e-440:270;this.setData({canvasHeight:a>270?270:a})},ready:function(){var t=this.properties,e=t.show,a=t.thumbUpNum;e&&this.initJumpBubble(),this.setData({targetNum:a})},detached:function(){this.data.interval&&this.$clearInterval(this.data.interval)},methods:{initJumpBubble:function(){var t=this;if(!this.data.initFlag){var e=null;this.createSelectorQuery().in(this).select("#cavs").fields({node:!0,computedStyle:["width","height"]}).exec(function(a){var b=wx.getSystemInfoSync().pixelRatio,l=a[0],n=l.width,s=l.height;(e=a[0].node)&&(e.width=parseInt(n,10)*b,e.height=parseInt(s,10)*b,t.bubbleList=i.default.getConfig("bubbleList"),t.data.bubble.dom=new u.default(e,{effect:"linear",speed:"default",width:70,dpr:b}),t.data.initFlag=!0)})}},createBubble:function(){var t=this,e=wx.createAnimation({delay:0,duration:50,timingFunction:"ease-in-out"});e.scale(.6).step(),e.scale(1).step(),e.scale(1.3).step(),e.scale(1).step(),this.setData({thumbUpAnimation:e.export()}),(0,b.globalSendMsg)(this.properties.live.liveId,(0,a.getChatGroupUpData)({type:"thumbs_up",pin:t.properties.live.pin||"",nickName:t.properties.live.nickName||"",groupid:t.properties.live.liveId||""})),this.data.bubble.bubbleNum+=1,this.data.targetNum+=1,this.setData({"bubble.bubbleNum":this.data.bubble.bubbleNum,targetNum:this.data.targetNum}),t.data.initFlag&&this.data.bubble.dom.create(this.getBubbleImg())},pushBubble:function(t){var e=this;this.setData({targetNum:Number(t)},function(){var t=this;this.data.initFlag&&(e.data.bubble.bubbleNum>0?e.data.interval||(e.data.interval=this.$setInterval(function(){e.data.bubble.bubbleNum<e.data.targetNum?(e.data.bubble.bubbleNum+=1,e.data.bubble.dom.create(e.getBubbleImg())):(t.$clearInterval(e.data.interval),e.data.interval=null)},100)):e.data.bubble.bubbleNum=e.data.targetNum)})},getBubbleImg:function(){var t=this.properties.live.skinConfig,e=(void 0===t?{}:t).likeSkinList,a=void 0===e?[]:e,i=0===a.length?this.bubbleList:a;return i[Math.floor(Math.random()*i.length)]}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/thumbUp/index.js'});require("pages/jd_live/components/liveRoom/live/thumbUp/index.js");