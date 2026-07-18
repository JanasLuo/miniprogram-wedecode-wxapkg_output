$gwx16_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_37 || [];
function gz$gwx16_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'detail-comment-con'])
Z([[2,'&&'],[[6],[[7],[3,'commentInfo']],[3,'scoreStatus']],[[6],[[7],[3,'commentInfo']],[3,'score']]])
Z([[6],[[7],[3,'commentInfo']],[3,'commentStatus']])
Z([[7],[3,'isShowCommentTips']])
Z([3,'triggerCommentTip'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_37=true;
var x=['./pages/show/detail/components/new/comment/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_37_1()
var lAK=_n('view')
_rz(z,lAK,'class',0,e,s,gg)
var aBK=_v()
_(lAK,aBK)
if(_oz(z,1,e,s,gg)){aBK.wxVkey=1
var eDK=_v()
_(aBK,eDK)
if(_oz(z,2,e,s,gg)){eDK.wxVkey=1
}
eDK.wxXCkey=1
}
else{aBK.wxVkey=2
}
var tCK=_v()
_(lAK,tCK)
if(_oz(z,3,e,s,gg)){tCK.wxVkey=1
var bEK=_n('comment-tips')
_rz(z,bEK,'bind:onClose',4,e,s,gg)
_(tCK,bEK)
}
aBK.wxXCkey=1
tCK.wxXCkey=1
tCK.wxXCkey=3
_(r,lAK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/comment/index.wxml'] = [$gwx16_XC_37, './pages/show/detail/components/new/comment/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/comment/index.wxml'] = $gwx16_XC_37( './pages/show/detail/components/new/comment/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/comment/index.js";define("pages/show/detail/components/new/comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},e="https://obj.pipi.cn/festatic/common/image/90104c1142aea6125910ea07eaa24a72.png",a="https://obj.pipi.cn/festatic/common/image/c643d4d2efb9a6e1049261f8f8cd2285.png",i="https://obj.pipi.cn/festatic/common/image/80017ae5a9b91b0a134c4de386734daa.png",s=getApp();s.MovieComponent({properties:{scoreInfo:{type:Object,default:function(){return{}}},commentInfo:{type:Object,default:function(){return{}}},projectId:{type:Number,default:null},isShowComment:{type:Boolean,default:!1},tabCounts:{type:Object,default:function(){return[]}},commentList:{type:Array,default:function(){return[]}},isSeen:{type:Boolean,default:!1}},data:{stars:[],info:!1,carousel:"",currentIndex:0,scoreText:"",afterPushFirstcommentList:[],style:"",height:"126rpx",radio:0,isShowCommentTips:!1,userImglist:[]},pageLifetimes:{show:function(){this.setCarousel()},hide:function(){this.clearCarousel()}},attached:function(){var t=this;this.stats("view","b_movie_ncwcx7b9_mv",{performance_id:this.data.projectId}),(this.data.commentInfo.commentStatus&&!this.data.commentList.length||this.data.commentList.length&&this.data.commentInfo.commentStatus&&!this.data.commentInfo.commented)&&this.stats("view","b_movie_pc9ixl7n_mv",{performance_id:this.data.projectId});var e=this.data.commentList,a=e.length&&[].concat(function(t){if(Array.isArray(t)){for(var e=0,a=Array(t.length);e<t.length;e++)a[e]=t[e];return a}return Array.from(t)}(e),[e[0]])||[],i=a.map((function(e){return t.getStars(e.score)}));this.setData({stars:i,afterPushFirstcommentList:a}),wx.getSystemInfo({success:function(e){var a=e.windowWidth/750,i=126*a+"px";t.setData({height:i,radio:a})}}),this.setCarousel(),this.data.commentList&&this.data.commentList.length&&this.setData({userImglist:this.data.commentList.slice(0,3)})},detached:function(){this.clearCarousel()},methods:{getStars:function(t){if(t)return t=Math.ceil(t),{0:[i,i,i,i,i],1:[a,i,i,i,i],2:[e,i,i,i,i],3:[e,a,i,i,i],4:[e,e,i,i,i],5:[e,e,a,i,i],6:[e,e,e,i,i],7:[e,e,e,a,i],8:[e,e,e,e,i],9:[e,e,e,e,a],10:[e,e,e,e,e]}[t.toString()]},showInfo:function(){this.setData({info:!this.data.info})},hideInfo:function(){this.setData({info:!1})},setCarousel:function(){var t=this;this.clearCarousel();var e=this.data.afterPushFirstcommentList,a=this.data.radio,i=e.length;if(!(i<=2)){var s="",n=setInterval((function(){if(s&&(clearTimeout(s),s=""),i&&t.data.currentIndex<i-1){var e=t.data.currentIndex,n="transform: translateY("+166*-(e+1)+"rpx);transition:transform 1200ms;";a&&(n="transform: translateY("+166*-(e+1)*a+"px);transition:transform 1200ms;margin-bottom: "+40*a+"px;height:"+126*a+"px"),t.setData({currentIndex:e+1,style:n}),e+1===i-1&&(s=setTimeout((function(){t.setData({currentIndex:0,style:""})}),1200))}else t.setData({currentIndex:0,style:""})}),2e3);this.setData({carousel:n})}},clearCarousel:function(){var t=this.data.carousel;t&&(clearInterval(t),this.setData({carousel:""}))},statsHandler:function(e){var a=this,i={city_id:s.getPropSafely("$location.city.id",s,10),performance_id:this.data.projectId},n={commentView:function(){a.stats("view","b_movie_ys7qro2b_mv",i)},commentClick:function(){a.setTag("movie",{c_c21utqjf:t({bid:"b_movie_ys7qro2b_mc"},i)}),a.stats("b_movie_ys7qro2b_mc",i)}}[e];n&&n()},triggerCommentTip:function(){this.setData({isShowCommentTips:!this.data.isShowCommentTips})},gotoWrite:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_pc9ixl7n_mc",performance_id:this.data.projectId}}),this.stats("b_movie_pc9ixl7n_mc",{performance_id:this.data.projectId}),this.triggerEvent("postComment")},goTomyComment:function(){this.triggerEvent("toMyCommentList")},toCommentList:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_ncwcx7b9_mc",performance_id:this.data.projectId}}),this.stats("b_movie_ncwcx7b9_mc",{performance_id:this.data.projectId}),wx.navigateTo({url:"/pages/showsubs/comments/list?id="+this.data.projectId+"&type=list"})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/comment/index.js'});require("pages/show/detail/components/new/comment/index.js");