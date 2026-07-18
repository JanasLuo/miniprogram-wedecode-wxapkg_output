$gwx25_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_8 || [];
function gz$gwx25_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'movie']])
Z([3,'setShareImage'])
Z([3,'showSettingDialog'])
Z([3,'shareDialog'])
Z(z[0])
Z([3,'dialog-sign'])
Z([3,'dialogEnsure'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_8=true;
var x=['./pages/commentsub/watched.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_8_1()
var bYE=e_[x[0]].j
var oZE=_v()
_(r,oZE)
if(_oz(z,0,e,s,gg)){oZE.wxVkey=1
}
var o2E=_mz(z,'sharedialog',['noCustomNavigation',-1,'bindsetimage',1,'bindshowsetting',1,'id',2,'movieData',3],[],e,s,gg)
_(r,o2E)
var f3E=_mz(z,'dialog',['customClass',5,'id',1],[],e,s,gg)
_(r,f3E)
var x1E=_v()
_(r,x1E)
if(_oz(z,7,e,s,gg)){x1E.wxVkey=1
var c4E=_mz(z,'yoda-slider',['bind:sliderEvent',8,'id',1,'title',2],[],e,s,gg)
_(x1E,c4E)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oZE.wxXCkey=1
x1E.wxXCkey=1
x1E.wxXCkey=3
bYE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/watched.wxml'] = [$gwx25_XC_8, './pages/commentsub/watched.wxml'];else __wxAppCode__['pages/commentsub/watched.wxml'] = $gwx25_XC_8( './pages/commentsub/watched.wxml' );
	;__wxRoute = "pages/commentsub/watched";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/watched.js";define("pages/commentsub/watched.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e,t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var i=arguments[t];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(e[o]=i[o])}return e},i=require("../../scripts/utils"),o=(e=i)&&e.__esModule?e:{default:e},n=getApp(),s=n.require("scripts/movie"),a=s.movie,r=s.format,u=s.movieWish,c="本片尚未上映",h="本剧尚未上映";n.MoviePage({data:{placeholderText:"",movie:{}},val_cid:"c_movie_cxhxqs1v",onLoad:function(e){this.options=e,this.shareDialog=this.selectComponent("#shareDialog"),this.getMovie()},onShow:function(){},getMovie:function(){var e=this;this.loading(!0),a(this.options.movieId).then(r).then((function(t){e.loading(!1),e.setData({movie:t,ci:n.$location.city?n.$location.city.id:0,placeholderText:0===t.type?c:h})})).catch((function(t){e.loading(!1),e.reportError(t)}))},onTapLike:function(){var e=this;n.checkLogin({ignoreLogin:!0,warn:"添加想看前请先登录",success:function(){var i=e.data.movie||{},s=i.id,a=i.showst,r={userId:n.$user.id,token:n.$user.token,type:1===e.data.movie.wishst?0:1,business:2,clientType:"touch",uuid:n.$uuidV2},c=!!r.type?"post":"delete";"post"===c&&wx.vibrateShort({}),r.type&&e.shareDialog.showDialog(e.data.movie),!r.type||1!==e.data.movie.showst&&4!==e.data.movie.showst||e.subscribeMessage(),u({method:c,movieId:s,type:r.type,showst:a}).then((function(i){(i.data||{}).id===s?(e.setData({movie:t({},e.data.movie,{wishst:r.type})}),wx.hideToast(),wx.showToast({title:"已"+(r.type?"标记":"取消")+"想看",icon:"success",duration:1e3}),r.type&&(e.onShareAppMessage=function(t){if(e.shareImageUrl&&"button"===t.from&&"share-btn"===n.getPropSafely("dataset.type",t.target)){var i=n.$user.nickName||n.getPropSafely("wxUserInfo.userInfo.nickName",n.$user);return e.stats("b_movie_kovbuxuk_mc"),{title:i+"想看了《"+e.data.movie.nm+"》,快来看看吧",imageUrl:e.shareImageUrl,path:o.default.forwardShareURL("pages/movie/movie?movieId="+e.options.movieId+"&"+n.shareParams({lstype:"wechat"}))}}},e.timeout=setTimeout((function(){e.shareDialog.showLoading(e.data.movie)}),1e3))):e.toast((r.type?"标记":"取消")+"想看失败",1e3)})).catch((function(t){e.reportError(t)}))}})},subscribeMessage:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,i){return function o(n,s){try{var a=t[n](s),r=a.value}catch(e){return void i(e)}if(!a.done)return Promise.resolve(r).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(r)}("next")}))}}(regeneratorRuntime.mark((function t(){var i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.requestSubscribeMessage({tplKey:"wish",scene:"",biz:"media",isShowGuide:!0,isShowReOpenGuide:!0,subscribeMsgCustomNav:!0}).catch((function(e){return e}));case 2:(i=t.sent).success&&i.oneMoreAccept&&"single"===i.type&&e.toast("影片上映前会通知您～");case 4:case"end":return t.stop()}}),t,e)})))()},showSettingDialog:function(){var e=this;this.ensureDialog||(this.ensureDialog=this.selectComponent("#dialogEnsure")),this.ensureDialog.show({titleText:"是否前往进行授权？",buttons:[{text:"取消",secondary:!0,clickFunc:function(){e.ensureDialog.hide()}},{text:"去授权",openType:"openSetting",clickFunc:function(){e.ensureDialog.hide()}}]})},hideDialog:function(){this.shareDialog.hideDialog(!0),this.ensureDialog&&this.ensureDialog.hide()},setShareImage:function(e){this.shareImageUrl=e.detail.url},onUnload:function(){clearTimeout(this.timeout)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/watched.js'});require("pages/commentsub/watched.js");