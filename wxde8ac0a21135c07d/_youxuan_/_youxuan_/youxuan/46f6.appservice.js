$gwx38_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_29 || [];
function gz$gwx38_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'imgLoad'])
Z([3,'video-poster'])
Z([[7],[3,'isBlockImg']])
Z([[7],[3,'mode']])
Z([[12],[[6],[[7],[3,'tools']],[3,'transformImgSrc']],[[5],[[5],[[5],[[7],[3,'imageUrl']]],[[2,'&&'],[[7],[3,'videoUrl']],[[2,'!'],[[7],[3,'videoLoadError']]]]],[[7],[3,'enableGif']]]])
Z([a,[[2,'?:'],[[7],[3,'isBlockImg']],[1,'display: block;'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'videoLoaded']],[1,'display:none;visibility:hidden;'],[1,'']]])
Z([[7],[3,'styleStr']])
Z([[7],[3,'webpConf']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'enableVideo']],[[7],[3,'canShowVideo']]],[[7],[3,'videoUrl']]],[[2,'||'],[[7],[3,'imgLoaded']],[[2,'!'],[[7],[3,'imageUrl']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_29=true;
var x=['./youxuan/46f6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_29_1()
var hKR=_mz(z,'aebi',['bind:load',0,'class',1,'isBlockImg',1,'mode',2,'src',3,'style',4,'styleStr',5,'webpConf',6],[],e,s,gg)
_(r,hKR)
var cJR=_v()
_(r,cJR)
if(_oz(z,8,e,s,gg)){cJR.wxVkey=1
}
cJR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/46f6.wxml'] = [$gwx38_XC_29, './youxuan/46f6.wxml'];else __wxAppCode__['youxuan/46f6.wxml'] = $gwx38_XC_29( './youxuan/46f6.wxml' );
	;__wxRoute = "youxuan/46f6";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/46f6.js";define("youxuan/46f6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./7ef8.js").getApp,t=require("./7ef8.js").Component,o=require("./1838.js"),a=require("./1fcc.js"),r=require("./2ed2.js"),i=(o(require("./b232.js")),o(require("./911b.js")),require("./76a9.js"));require("./b8a1.js")(t)({properties:{enableGif:{type:Boolean,value:!0},imageUrl:{type:String,value:""},mode:{type:String,value:"scaleToFill"},webpConf:{type:Object,value:{}},styleStr:{type:String},imgContainerStyle:{type:String},isBlockImg:{type:Boolean},videoKey:{type:String,value:""},videoUrl:{type:String,value:""},lazyPlay:{type:Boolean,value:!0},enableVideo:{type:Boolean,value:!0},objectFit:{type:String,value:"fill"},duration:{type:Number},controls:{type:Boolean,value:!1},autoplay:{type:Boolean,value:!0},loop:{type:Boolean,value:!0},muted:{type:Boolean,value:!0},showPlayBtn:{type:Boolean,value:!1},showCenterPlayBtn:{type:Boolean,value:!1},enableProgressGesture:{type:Boolean,value:!1},videoLoadError:{type:Boolean,value:!1},poster:{type:String},useDefaultPoster:{type:Boolean,value:!1}},data:{videoLoaded:!1,imgLoaded:!1,defalutPoster:"https://img.meituan.net/groceryapi/d68e763c825dc0e388929ae1b375ce18631.jpg",canShowVideo:!0},attached:function(){this.pauseTag=!1},methods:{timeUpdate:function(){var e=this;this.data.videoLoaded||(this.setData({videoLoaded:!0},(function(){var t,o=e.data.videoKey;e.videoContext=i.createVideoContext(o||(null==(t=e.data.videoUrl)?void 0:t.replace(/\.mp4$/,"").slice(-6)),e)})),require.async("../asyncCommonPackage/ff00.js").then((function(t){t.createViewObserver.call(e)})),this.report(1))},imgLoad:function(){this.setData({imgLoaded:!0})},onVideoError:function(e){r.log.error("[bitc-video] video error: "+JSON.stringify(e)),this.report(0),this.setData({videoLoadError:!0})},report:function(t){var o,r;null==(o=e())||null==(r=o.$cat)||r.reportCustomMetricsV2("video_monitor",t,{system:(0,a.isIos)()?"ios":"android",channel:"wx",videoUrl:this.data.videoUrl||"",success:t})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/46f6.js'});require("youxuan/46f6.js");