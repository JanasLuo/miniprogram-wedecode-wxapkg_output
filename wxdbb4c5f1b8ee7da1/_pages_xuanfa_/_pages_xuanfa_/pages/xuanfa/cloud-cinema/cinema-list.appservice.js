$gwx42_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_10 || [];
function gz$gwx42_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container scroll-view-stats'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'cinemaList']])
Z(z[1])
Z([[2,'&&'],[[7],[3,'cinemaList']],[[6],[[7],[3,'cinemaList']],[3,'length']]])
Z([3,'closeSelectDialog'])
Z([3,'deleteSelected'])
Z([[7],[3,'selectCinemaList']])
Z([[7],[3,'showSelectDialog']])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_10=true;
var x=['./pages/xuanfa/cloud-cinema/cinema-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_10_1()
var eHG=e_[x[0]].j
var bIG=_n('view')
_rz(z,bIG,'class',0,e,s,gg)
var oJG=_v()
_(bIG,oJG)
var xKG=function(fMG,oLG,cNG,gg){
var oPG=_v()
_(cNG,oPG)
if(_oz(z,5,fMG,oLG,gg)){oPG.wxVkey=1
}
oPG.wxXCkey=1
return cNG
}
oJG.wxXCkey=2
_2z(z,3,xKG,e,s,gg,oJG,'item','index','index')
var cQG=_mz(z,'selected-cinema',['isBottomHeight',-1,'isEdit',-1,'bind:closeSelectDialog',6,'bind:deleteSelected',1,'cinemas',2,'isShow',3],[],e,s,gg)
_(bIG,cQG)
_(r,bIG)
_ic(x[1],e_,x[0],e,s,r,gg);
eHG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/cinema-list.wxml'] = [$gwx42_XC_10, './pages/xuanfa/cloud-cinema/cinema-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/cinema-list.wxml'] = $gwx42_XC_10( './pages/xuanfa/cloud-cinema/cinema-list.wxml' );
	;__wxRoute = "pages/xuanfa/cloud-cinema/cinema-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/xuanfa/cloud-cinema/cinema-list.js";define("pages/xuanfa/cloud-cinema/cinema-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../constant/_image"),e=require("../_cloud-cinema"),i=require("../../../scripts/utils"),a=getApp();a.MoviePage({val_cid:"c_movie_4dskt2n1",data:{checkedIcon:t.checkedIcon,uncheckedIcon:t.uncheckedIcon,cinemaList:[],keyword:"",city:{},hasMore:!0,selectCinemaList:[],showSelectDialog:!1},onLoad:function(){var t=this;this.getOpenerEventChannel().on("initCinemaList",(function(e){t.setData({selectCinemaList:e.selectedCinemas})}));var e=a.get("cloud-cinema-city")||a.$location.city||{id:1,nm:"北京"};this.setData({city:e}),this.fetchCinemaList(1,e.id),this.getKeyword=(0,i.debounce)(this.getKeyword.bind(this),400)},fetchCinemaList:function(t,i){var a=this;wx.showLoading({title:"正在加载",mask:!0}),(0,e.cinemaList)(t,i).then((function(t){var e=t.cinemas,i=void 0===e?[]:e;return 0===i.length?a.setData({hasMore:!1}):a.data.hasMore||a.setData({hasMore:!0}),i})).then((function(t){var e=a.data.selectCinemaList,i=void 0===e?[]:e;return a.formatCinemaList(t,i)})).then((function(e){wx.hideLoading(),a.setData({cinemaList:1!==t?a.data.cinemaList.concat(e):e,page:t})})).catch((function(t){wx.hideLoading(),a.reportError(t)}))},fetchSearchCinema:function(t,i,a){var n=this;(0,e.searchCinema)(t,i,a).then((function(t){if(t&&t[0]){var e=t[0].list,i=void 0===e?[]:e;return 0===i.length?n.setData({hasMore:!1}):n.data.hasMore||n.setData({hasMore:!0}),i}return[]})).then((function(t){var e=n.data.selectCinemaList,i=void 0===e?[]:e;return n.formatCinemaList(t,i)})).then((function(t){n.setData({cinemaList:t})})).catch((function(t){n.reportError(t)}))},formatCinemaList:function(t){var e=this,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return t.map((function(t){t.name=t.nm,t.address=t.addr,t.cityName=e.data.city.nm;var a=i.find((function(e){return t.id===e.id}));return t.check=!!a&&a.check,t}))},getKeyword:function(t){var e=this.data.city,i=t.detail.value;this.setData({keyword:i}),i?this.fetchSearchCinema(i,e.id,1):this.fetchCinemaList(1,e.id)},searchWord:function(){var t=this,e=this.data.city,i=void 0;return function(a){i&&clearTimeout(i),i=setTimeout((function(){t.fetchSearchCinema(a,e.id,1)}),400)}},onInputConfirm:function(t){var e=t.detail.value,i=this.data.city;this.setData({keyword:e}),e?this.fetchSearchCinema(e,i.id,1):this.fetchCinemaList(1,i.id)},onReachBottom:function(){var t=this.data,e=t.page,i=t.hasMore,a=t.city,n=t.keyword;i&&(n?this.fetchSearchCinema(n,a.id,1):this.fetchCinemaList(e+1,a.id))},selectCinema:function(t){var e=t.currentTarget.dataset.index,i=this.data,a=i.cinemaList,n=i.selectCinemaList,s=void 0===n?[]:n;if(s.length<10){var c=a[e];c.check=!c.check,a[e]=c,c.check?s.push(c):s=s.filter((function(t){return t.id!==c.id})),this.setData({cinemaList:a,selectCinemaList:s})}},showDialog:function(){var t=this;this.stats("b_movie_vf77ofko_mc");var e=this.data.selectCinemaList;0!==(void 0===e?[]:e).length?this.setData({showSelectDialog:!this.data.showSelectDialog},(function(){t.viewReport()})):wx.showToast({title:"请先添加影院",icon:"none"})},closeSelectDialog:function(){this.setData({showSelectDialog:!1})},deleteSelected:function(t){this.stats("b_movie_5lb2heyf_mc");var e=t.detail.cinema,i=this.data,a=i.cinemaList,n=i.selectCinemaList,s=void 0===n?[]:n;s=s.filter((function(t){return t.id!==e.id})),a=this.formatCinemaList(a,s),this.setData({cinemaList:a,selectCinemaList:s})},submitCinema:function(){this.stats("b_movie_mm6a1xbl_mc");var t=this.data.selectCinemaList,e=void 0===t?[]:t;0!==e.length?(this.getOpenerEventChannel().emit("updateCinemaList",{selectCinemaList:e}),a.goto(-1)):wx.showToast({title:"请先添加影院",icon:"none"})},onShow:function(){var t=a.get("cloud-cinema-city")||{};t.id&&t.id!==this.data.city.id&&(this.setData({city:t}),this.fetchCinemaList(1,t.id))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/xuanfa/cloud-cinema/cinema-list.js'});require("pages/xuanfa/cloud-cinema/cinema-list.js");