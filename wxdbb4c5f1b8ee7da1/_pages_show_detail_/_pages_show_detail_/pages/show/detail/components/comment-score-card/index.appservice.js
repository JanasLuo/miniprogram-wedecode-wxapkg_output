$gwx16_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_16 || [];
function gz$gwx16_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'comment-score-card '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project'],[1,'']]])
Z([[7],[3,'info']])
Z([3,'toList'])
Z([3,'body-right'])
Z([a,[3,'height: '],[[7],[3,'height']]])
Z([3,'isShowComment'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_16=true;
var x=['./pages/show/detail/components/comment-score-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_16_1()
var oVD=_n('view')
_rz(z,oVD,'class',0,e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,1,e,s,gg)){fWD.wxVkey=1
}
var cXD=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var hYD=_v()
_(cXD,hYD)
if(_oz(z,5,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
_(oVD,cXD)
fWD.wxXCkey=1
_(r,oVD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/comment-score-card/index.wxml'] = [$gwx16_XC_16, './pages/show/detail/components/comment-score-card/index.wxml'];else __wxAppCode__['pages/show/detail/components/comment-score-card/index.wxml'] = $gwx16_XC_16( './pages/show/detail/components/comment-score-card/index.wxml' );
	;__wxRoute = "pages/show/detail/components/comment-score-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/comment-score-card/index.js";define("pages/show/detail/components/comment-score-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}var e,a=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},r="https://obj.pipi.cn/festatic/common/image/90104c1142aea6125910ea07eaa24a72.png",n="https://obj.pipi.cn/festatic/common/image/c643d4d2efb9a6e1049261f8f8cd2285.png",i="https://obj.pipi.cn/festatic/common/image/80017ae5a9b91b0a134c4de386734daa.png",s=getApp();s.MovieComponent((t(e={properties:{isGameProject:{type:Boolean,value:!1}},data:{stars:[],info:!1,carousel:"",currentIndex:0,scoreText:"",afterPushFirstcommentList:[],style:"",height:"126rpx",radio:0}},"properties",{scoreInfo:{type:Object,default:function(){return{}}},projectId:{type:Number,default:null},isShowComment:{type:Boolean,default:!1},tabCounts:{type:Object,default:function(){return[]}},commentList:{type:Array,default:function(){return[]}}}),t(e,"pageLifetimes",{show:function(){this.setCarousel()},hide:function(){this.clearCarousel()}}),t(e,"attached",(function(){var t=this;this.statsHandler("commentView");var e=this.data.commentList,a=e.length&&[].concat(function(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}(e),[e[0]])||[],r=a.map((function(e){return t.getStars(e.score)}));this.setData({stars:r,afterPushFirstcommentList:a}),wx.getSystemInfo({success:function(e){var a=e.windowWidth/750,r=126*a+"px";t.setData({height:r,radio:a})}}),this.setCarousel()})),t(e,"detached",(function(){this.clearCarousel()})),t(e,"methods",{getStars:function(t){if(t)return t=Math.ceil(t),{0:[i,i,i,i,i],1:[n,i,i,i,i],2:[r,i,i,i,i],3:[r,n,i,i,i],4:[r,r,i,i,i],5:[r,r,n,i,i],6:[r,r,r,i,i],7:[r,r,r,n,i],8:[r,r,r,r,i],9:[r,r,r,r,n],10:[r,r,r,r,r]}[t.toString()]},showInfo:function(){this.setData({info:!this.data.info})},hideInfo:function(){this.setData({info:!1})},toList:function(){this.statsHandler("commentClick"),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.properties.projectId+"&type=list"})},setCarousel:function(){var t=this;this.clearCarousel();var e=this.data.afterPushFirstcommentList,a=this.data.radio,r=e.length;if(!(r<=2)){var n="",i=setInterval((function(){if(n&&(clearTimeout(n),n=""),r&&t.data.currentIndex<r-1){var e=t.data.currentIndex,i="transform: translateY("+166*-(e+1)+"rpx);transition:transform 1200ms;";a&&(i="transform: translateY("+166*-(e+1)*a+"px);transition:transform 1200ms;margin-bottom: "+40*a+"px;height:"+126*a+"px"),t.setData({currentIndex:e+1,style:i}),e+1===r-1&&(n=setTimeout((function(){t.setData({currentIndex:0,style:""})}),1200))}else t.setData({currentIndex:0,style:""})}),2e3);this.setData({carousel:i})}},clearCarousel:function(){var t=this.data.carousel;t&&(clearInterval(t),this.setData({carousel:""}))},statsHandler:function(t){var e=this,r={city_id:s.getPropSafely("$location.city.id",s,10),performance_id:this.data.projectId},n={commentView:function(){e.stats("view","b_movie_ys7qro2b_mv",r)},commentClick:function(){e.setTag("movie",{c_c21utqjf:a({bid:"b_movie_ys7qro2b_mc"},r)}),e.stats("b_movie_ys7qro2b_mc",r)}}[t];n&&n()}}),e))}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/comment-score-card/index.js'});require("pages/show/detail/components/comment-score-card/index.js");