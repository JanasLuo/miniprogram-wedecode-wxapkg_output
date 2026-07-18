$gwx14_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_53 || [];
function gz$gwx14_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'image']]]])
Z([[7],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_53=true;
var x=['./lancer-async/components/mtpt-single-scolling-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_53_1()
var aHS=_v()
_(r,aHS)
if(_oz(z,0,e,s,gg)){aHS.wxVkey=1
var tIS=_n('image')
_rz(z,tIS,'src',1,e,s,gg)
_(aHS,tIS)
}
aHS.wxXCkey=1
aHS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/mtpt-single-scolling-text/index.wxml'] = [$gwx14_XC_53, './lancer-async/components/mtpt-single-scolling-text/index.wxml'];else __wxAppCode__['lancer-async/components/mtpt-single-scolling-text/index.wxml'] = $gwx14_XC_53( './lancer-async/components/mtpt-single-scolling-text/index.wxml' );
	;__wxRoute = "lancer-async/components/mtpt-single-scolling-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/mtpt-single-scolling-text/index.js";define("lancer-async/components/mtpt-single-scolling-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/getHost.js"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),i=getApp().Lancer.config;Component({properties:{selected:{type:Boolean,value:!1},background:{type:String},image:{type:String},height:{type:Number,value:50},width:{type:Number,value:600},left:{type:Number,value:0},top:{type:Number,value:10},fontsize:{type:Number,value:26},color:{type:String,value:"#fff"},href:{type:String,value:"#"},content:{type:String,value:"实际内容一行\n实际内容二行\n实际内容三行\n实际内容二行",observer:function(t){console.log("newVal",t);var e=t.replace(/\n/g," ");this.setData({supplement:e})}},direction:{type:String,value:"right-left"},during:{type:Number,value:6},margin:{type:String,value:""},remote:{type:Boolean,value:!1},secret:{type:String,value:""},prizeText:{type:String,value:""},lancer:{type:Object}},data:{visible:!0,animation:null,timer:null,duration:0,textWidth:0,wrapWidth:0},methods:{init:function(){var t=this;this.fetchRemote().then((function(){t.initAnimation()}))},destroyTimer:function(){this.timer&&(clearTimeout(this.timer),this.timer=null)},jump:function(){if(this.data.href){if(0===this.data.href.indexOf("#")){var t=this.data.href.slice(1);i.event.emit("jump2AnchorPoint",{href:t})}if(0===this.data.href.indexOf("http"))return void e.navigateTo({url:"/index/pages/h5/h5?f_pos=1&weburl=".concat(encodeURIComponent(this.data.href))});e.navigateTo({url:this.data.href})}},setupAnimation:function(){this.duration=this.textWidth/this.data.during*10,this.startAnimation()},initAnimation:function(){var t=this;this.isCompareVersion||(this.data.animation=e.createAnimation({duration:this.duration,timingFunction:"linear"})),e.createSelectorQuery().in(this).select(".text").boundingClientRect((function(e){if(e)if(t.textWidth=e.width,0===t.textWidth&&(t.textWidth=t.data.width),t.textWidth&&t.textWidth<t.data.width){var i=Math.ceil(t.data.width/t.textWidth)+1;t.setData({supplement:t.data.supplement.repeat(i)},(function(){t.textWidth=t.textWidth*i,t.setupAnimation()}))}else t.setupAnimation()})).exec()},startAnimation:function(){var t=this;this.destroyTimer();var e="right-left"===this.data.direction?0:-this.textWidth,i=0;if("right-left"===this.data.direction&&(i=-this.textWidth),this.isCompareVersion)this.comp.clearAnimation(".marquee_text"),this.comp.animate(".marquee_text",[{translateX:e},{translateX:i}],this.duration),this.timer=setTimeout((function(){t.comp.clearAnimation(".marquee_text"),t.startAnimation()}),this.duration);else{var n=this.data.animation.translateX(e).step({duration:0});this.setData({animationData:n.export()});var a=this.data.animation.translateX(i).step({duration:this.duration});setTimeout((function(){t.setData({animationData:a.export()})}),100),this.timer=setTimeout((function(){t.startAnimation()}),this.duration)}},fetchRemote:function(){var i=this,n=this.data.content,a=n?n.split("\n"):[],r=this.data.remote&&this.data.secret,s=this.data.prizeText,o="",h=[];return console.log("flag",r,this.data.remote,this.data.secret),new Promise((function(n){r?e.request({url:"".concat((0,t.getHost)(i.env),"/topcube/api/toc/drawLottery/getWinPrizeUserList"),data:{drawLotterySecret:i.data.secret},success:function(t){var e=t.data.data||[];s&&e&&e.length>0?(e.forEach((function(t){h.length<=40&&t.userName&&t.prizeName&&(o=(o=s.replace(/#手机号#/,t.userName)).replace(/#prizeName#/,t.prizeName),h.push(o))})),0===h.length&&(h=h.concat(a)),i.setData({supplement:"".concat(h.join(" ")," ")},(function(){n()}))):n()},fail:function(){n()}}):n()}))}},attached:function(){var i=this,n=(this.data.lancer&&this.data.lancer.pageInfo||{}).pageId;this.env=(0,t.getEnv)(n),this.comp=this;var a=e.getSystemInfoSync().SDKVersion;this.isCompareVersion=function(t,e){t=t.split("."),e=e.split(".");for(var i=Math.max(t.length,e.length);t.length<i;)t.push("0");for(;e.length<i;)e.push("0");for(var n=0;n<i;n++){var a=parseInt(t[n]),r=parseInt(e[n]);if(a>r)return 1;if(a<r)return-1}return 0}(a,"2.9.0")>=0,this.showDirectLotteryListen=this.init.bind(this),this.data.lancer.event.on("showDirectLottery",this.showDirectLotteryListen),this.intersectionObserver=e.createIntersectionObserver(this),this.intersectionObserver.relativeToViewport().observe(".marquee_container",(function(t){t.intersectionRatio>0&&(i.init(),i.intersectionObserver.disconnect())}))},detached:function(){this.destroyTimer(),this.showDirectLotteryListen&&this.data.lancer.event.off("showDirectLottery",this.showDirectLotteryListen)}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/mtpt-single-scolling-text/index.js'});require("lancer-async/components/mtpt-single-scolling-text/index.js");