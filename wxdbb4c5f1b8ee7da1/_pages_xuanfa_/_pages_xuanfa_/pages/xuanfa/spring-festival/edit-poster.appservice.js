$gwx42_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_41 || [];
function gz$gwx42_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cancelEdit'])
Z([3,'invitation'])
Z([a,[3,'background: '],[[6],[[7],[3,'posterInfo']],[3,'backgroundColor']]])
Z([[7],[3,'isEdit']])
Z([3,'cancelPoster'])
Z([3,'selectedPoster'])
Z([[7],[3,'isShowPoster']])
Z([[7],[3,'posterList']])
Z([[7],[3,'posterInfo']])
Z([[2,'!'],[[7],[3,'isEdit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_41=true;
var x=['./pages/xuanfa/spring-festival/edit-poster.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_41_1()
var t9U=e_[x[0]].j
var e0U=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var bAV=_v()
_(e0U,bAV)
if(_oz(z,3,e,s,gg)){bAV.wxVkey=1
}
var xCV=_mz(z,'selected-poster',['bind:closeDialog',4,'bind:selectedItem',1,'isShow',2,'posters',3,'selectedPoster',4],[],e,s,gg)
_(e0U,xCV)
var oBV=_v()
_(e0U,oBV)
if(_oz(z,9,e,s,gg)){oBV.wxVkey=1
}
bAV.wxXCkey=1
oBV.wxXCkey=1
_(r,e0U)
_ic(x[1],e_,x[0],e,s,r,gg);
t9U.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/spring-festival/edit-poster.wxml'] = [$gwx42_XC_41, './pages/xuanfa/spring-festival/edit-poster.wxml'];else __wxAppCode__['pages/xuanfa/spring-festival/edit-poster.wxml'] = $gwx42_XC_41( './pages/xuanfa/spring-festival/edit-poster.wxml' );
	;__wxRoute = "pages/xuanfa/spring-festival/edit-poster";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/spring-festival/edit-poster.js";define("pages/xuanfa/spring-festival/edit-poster.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function i(n,a){try{var o=e[n](a),s=o.value}catch(t){return void r(t)}if(!o.done)return Promise.resolve(s).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},r=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var r=[],i=!0,n=!1,a=void 0;try{for(var o,s=t[Symbol.iterator]();!(i=(o=s.next()).done)&&(r.push(o.value),!e||r.length!==e);i=!0);}catch(t){n=!0,a=t}finally{try{!i&&s.return&&s.return()}finally{if(n)throw a}}return r}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=require("../_cloud-cinema"),n=require("../constant/_image"),a=require("../constant/_index"),o=require("../../../scripts/utils"),s=getApp();s.MoviePage({val_cid:"c_movie_nr0hhs13",data:{editPosterTitle:n.editPosterTitle,downArrowRed:n.downArrowRed,isLongMovieName:!1,isEdit:!1,isShowAvatar:!0,isShowSeatNum:!1,isShowPoster:!1,initPosterUrl:"",posterInfo:{},nickName:"",avatarUrl:"",posterList:[],isFirstTime:!0},onLoad:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.options=e,t.next=3,require.async("../../../pages/reviewsub/scripts/_uploadImage").catch((function(t){r.reportError(t)}));case 3:r._uploadImage=t.sent,r.getOpenerEventChannel().on("initPosterUrl",(function(t){r.setData({initPosterUrl:t.initPosterUrl})})),r.setKeyboardHeight=(0,o.debounce)(r.setKeyboardHeight.bind(r),200),r.listenKeyboardHeight(),r.fetchData();case 9:case"end":return t.stop()}}),t,r)})))()},fetchData:function(){var t=this,e=this.options,o=e.movieId,c=e.seatAmount,u=e.orderId,h=e.isFirstTime;Promise.all([(0,i.getUserInfo)(a.subType.spring_festival,u),(0,i.getInvitationInfo)(o,a.subType.spring_festival),(0,i.postersByMovieId)(o)]).then((function(e){var i=r(e,3),a=i[0],o=void 0===a?{}:a,u=i[1],f=void 0===u?{}:u,d=i[2],l=void 0===d?[]:d,v=o.nickName,g=o.avatar,m=o.showAvatar,p=o.showCount,w=o.posterUrl,b=!1;f.movieName&&f.movieName.length>10&&(f.movieName=f.movieName.slice(0,10)+"...",b=!0);var y=t.data.initPosterUrl,I=y||f.imageUrl,S={imageId:0,imageUrl:I,posterBig:s.img(I,{w:335,h:435,c:0}),posterSmall:s.img(I,{w:130,h:183,c:0}),backgroundColor:f.backgroundColor,index:0},U=l.map((function(t,e){return t.posterBig=s.img(t.imageUrl,{w:335,h:435,c:0}),t.posterSmall=s.img(t.imageUrl,{w:130,h:183,c:0}),t.index=e,(w||y)===t.imageUrl&&(S=t),t})),E=s.img(g,{w:120,h:120})||n.defaultAvatarUrl;t.setData({invitationInfo:f,posterInfo:S,nickName:v,avatarUrl:E,isLongMovieName:b,seatAmount:c,isShowAvatar:m,isShowSeatNum:"first"!==h&&p,posterList:U})})).catch((function(e){t.reportError(e)}))},listenKeyboardHeight:function(){var t=this;wx.onKeyboardHeightChange((function(e){t.setKeyboardHeight(e.height)}))},setKeyboardHeight:function(t){0===t?this.setData({isEdit:!1}):this.setData({isEdit:!0})},showEdit:function(){var t=this.data.isEdit;this.setData({isEdit:!t})},cancelEdit:function(){this.setData({isEdit:!1})},showPoster:function(){this.setData({isShowPoster:!0,isEdit:!1})},cancelPoster:function(){this.setData({isShowPoster:!1})},selectedPoster:function(r){var n=this;return t(regeneratorRuntime.mark((function t(){var a,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=r.detail.item,o=n.data.posterInfo,!a.backgroundColor){t.next=5;break}return n.setData({posterInfo:a}),t.abrupt("return");case 5:return t.next=7,(0,i.bgColorByPoster)(a.imageUrl).catch((function(t){return n.reportError(t)}));case 7:s=t.sent,n.setData({posterInfo:e({},a,{backgroundColor:s||o.backgroundColor})});case 9:case"end":return t.stop()}}),t,n)})))()},uploadImage:function(){var t=this;s.wx2promiseify(wx.chooseImage,{count:1}).then((function(e){var r=e.tempFilePaths;r&&1===r.length&&(t.loadingWithTitle({isLoading:!0,title:"图片上传中",duration:3e4}),t._uploadImage(r[0]).then((function(e){if(!e)throw new Error("图片上传失败");t.loadingWithTitle({isLoading:!1}),t.setData({avatarUrl:s.img(e,{w:120,h:120})})})).catch((function(e){t.reportError(e)})))}))},byteLength:function(t){var e=0;if(t.length<=0)return e;for(var r=0;r<t.length;r++)e+=t.charCodeAt(r)>255?2:1;return e},inputChange:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var n,a,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.detail.value,!(r.byteLength(n)>16)){t.next=7;break}return r.toast("昵称不超过8个字"),r.setData({isEdit:!0}),t.abrupt("return");case 7:return t.next=9,(0,i.wordsScreen)(n).catch();case 9:if(t.t0=t.sent,t.t0){t.next=12;break}t.t0={};case 12:if(a=t.t0,s=(o=a||{}).success,c=o.errMsg,s){t.next=18;break}return r.toast(c||"昵称含有敏感词，请重新填写"),r.setData({isEdit:!0}),t.abrupt("return");case 18:r.setData({nickName:n});case 19:case"end":return t.stop()}}),t,r)})))()},confirm:function(){var t=this,e=this.data,r=e.isShowAvatar,n=e.nickName,o=e.avatarUrl,s=e.isShowSeatNum,c=e.posterInfo,u=e.isEdit,h=e.isShowPoster,f=this.options,d=f.movieId,l=f.orderId;if(u)this.setData({isEdit:!1});else if(h)this.setData({isShowPoster:!1});else{var v={movieId:d,avatar:o,showAvatar:r,nickName:n,showCount:s,orderId:l,posterUrl:c.imageUrl,activitySubType:a.subType.spring_festival};(0,i.saveShareInfo)(v).then((function(e){t.getOpenerEventChannel().emit("updateUserInfo",{nickName:n,avatar:o,isShowAvatar:r,isShowSeatNum:s,posterUrl:c.imageUrl}),wx.navigateBack()})).catch((function(e){t.reportError(e),t.toast("网络请求出错，请稍后重试")}))}},onUnLoad:function(){wx.offKeyboardHeightChange((function(){}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/spring-festival/edit-poster.js'});require("pages/xuanfa/spring-festival/edit-poster.js");