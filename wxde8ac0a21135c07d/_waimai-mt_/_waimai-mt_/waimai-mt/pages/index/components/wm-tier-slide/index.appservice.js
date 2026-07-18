$gwx65_XC_155=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_155 || [];
function gz$gwx65_XC_155_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_155_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_155_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_155_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'touchend'])
Z([3,'touchmove'])
Z([3,'touchstart'])
Z([3,'swiper-container swiper-page'])
Z([[7],[3,'style']])
Z([[7],[3,'child']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'currentIndexChange'])
Z([3,'handleEvent'])
Z(z[7])
Z([[7],[3,'viewId']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_155_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_155_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_155=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_155=true;
var x=['./waimai-mt/pages/index/components/wm-tier-slide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_155_1()
var cK8=_mz(z,'view',['bindtouchend',0,'bindtouchmove',1,'bindtouchstart',1,'class',2,'style',3],[],e,s,gg)
var oL8=_v()
_(cK8,oL8)
var lM8=function(tO8,aN8,eP8,gg){
var oR8=_v()
_(eP8,oR8)
if(_oz(z,7,tO8,aN8,gg)){oR8.wxVkey=1
var xS8=_mz(z,'element-vhost',['bind:currentIndexChange',8,'bind:event',1,'nodes',2,'viewId',3],[],tO8,aN8,gg)
_(oR8,xS8)
}
oR8.wxXCkey=1
oR8.wxXCkey=3
return eP8
}
oL8.wxXCkey=4
_2z(z,5,lM8,e,s,gg,oL8,'item','index','index')
_(r,cK8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_155";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_155();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/wm-tier-slide/index.wxml'] = [$gwx65_XC_155, './waimai-mt/pages/index/components/wm-tier-slide/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/wm-tier-slide/index.wxml'] = $gwx65_XC_155( './waimai-mt/pages/index/components/wm-tier-slide/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/wm-tier-slide/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/wm-tier-slide/index.js";define("waimai-mt/pages/index/components/wm-tier-slide/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../mt-app-adaptor.js"),i=t.Component,e=t.wx;i({properties:{a:Object,style:{type:String,value:""},visibleCount:{type:Number,value:3},autoPlay:{type:null,value:!1},aspectRatio:{type:Number,value:1.3},scaleOffset:{type:Number,value:.9},interactionEnable:{type:null,value:!0},borderRadius:{type:String,value:"6px"},videoInterval:{type:Number,value:5e3},gifInterval:{type:Number,value:2e3},defaultInterval:{type:Number,value:1500},scrollMode:{type:String,value:"singleLeft"},styleArr:{type:Array,value:[]},childAttr:{type:Array,value:[]},child:{type:Array,value:[]},onIndexChangeCb:{type:null}},data:{indexArray:[4,3,2],animation:[],left:0,currentIndex:0},observers:{child:function(){this.canClick=!0,this.isMove=!1,this.animation=[],this.timer&&clearTimeout(this.timer),this.handleSlide()}},created:function(){this.canClick=!0,this.isMove=!1,this.animation=[],this.timer=null},attached:function(){},ready:function(){},detached:function(){clearTimeout(this.timer)},error:function(t){},methods:{moduleError:function(t){},handleSlide:function(){var t,i=this;this.posArray=[0,"10%","20%"],this.scaArray=[1,.9,.8],this.opaArray=[1,1,1],this.indArray=[4,3,2],this.intervalArray=[];for(var r=this.properties.child.length,a=3;a<r;a++)this.posArray.push("20%"),this.scaArray.push(.8),this.opaArray.push(0),this.indArray.push(1);this.setData({indexArray:this.indArray});for(var n=0;n<r;n++){var s=e.createAnimation({duration:500,timingFunction:"ease-out"});this.animation.push(s),JSON.stringify(this.properties.child[n]||"").indexOf("wm-gif-image")>=0?this.intervalArray.push(this.properties.gifInterval):JSON.stringify(this.properties.child[n]||"").indexOf("wm-item-video")>=0?this.intervalArray.push(this.properties.videoInterval):this.intervalArray.push(this.properties.defaultInterval)}this.timer&&clearTimeout(this.timer),!0!==this.properties.autoPlay&&"true"!==this.properties.autoPlay||(this.timer=(t=function(){i.tapLeft()},void(i.timer=setTimeout((function e(){t.call(null),i.timer=setTimeout(e,i.intervalArray[i.data.currentIndex%r])}),i.intervalArray[i.data.currentIndex%r]))))},handleEvent:function(t){this.triggerEvent("event",null==t?void 0:t.detail)},touchstart:function(t){this.setData({left:t.touches[0].pageX})},touchmove:function(t){if(!this.isMove){var i=1*(t.touches[0].pageX-this.data.left),e=(i=(i=i>60?60:i)<-60?-60:i)/60;1==e?(this.isMove=!0,this.tapRight()):-1==e&&(this.isMove=!0,this.tapLeft())}},touchend:function(t){var i=this;setTimeout((function(){i.isMove=!1}),500)},tapLeft:function(){!1!==this.properties.interactionEnable&&"false"!==this.properties.interactionEnable&&this.tapFunc("left")},tapFunc:function(t){var i=this;if(this.canClick){this.canClick=!1,setTimeout((function(){i.canClick=!0}),500);for(var e="right"===t?this.rollLeft(this.posArray,1):this.rollRight(this.posArray,1),r="right"===t?this.rollLeft(this.scaArray,1):this.rollRight(this.scaArray,1),a="right"===t?this.rollLeft(this.opaArray,1):this.rollRight(this.opaArray,1),n="right"===t?this.rollLeft(this.indArray,1):this.rollRight(this.indArray,1),s=this.data.animation,o=0;o<this.properties.child.length;o++)this.animation[o].scale(r[o],r[o]).left(e[o]).opacity(a[o]).step(),s[o]=this.animation[o].export();var h="right"===t?--this.data.currentIndex:++this.data.currentIndex;this.setData({animation:s,currentIndex:h,indexArray:n})}},tapRight:function(){0!=this.properties.interactionEnable&&"false"!=this.properties.interactionEnable&&"horizontal"===this.properties.scrollMode&&this.tapFunc("right")},rollLeft:function(t,i){for(var e=0;e<i;e++){for(var r=t.length-1,a=t[0],n=0;n<r;n++)t[n]=t[n+1];t[r]=a}return t.concat()},rollRight:function(t,i){for(var e=0;e<i;e++){for(var r=t.length-1,a=t[r],n=r;n>0;n--)t[n]=t[n-1];t[0]=a}return t.concat()},currentIndexChange:function(){}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/wm-tier-slide/index.js'});require("waimai-mt/pages/index/components/wm-tier-slide/index.js");