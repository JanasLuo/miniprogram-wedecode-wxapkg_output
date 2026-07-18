$gwx33_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_2 || [];
function gz$gwx33_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScrollView'])
Z([3,'loadMore'])
Z([3,'images-container'])
Z([1,true])
Z([[2,'||'],[[2,'!'],[[7],[3,'photos']]],[[2,'!'],[[6],[[7],[3,'photos']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_2=true;
var x=['./pages/actor/photo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_2_1()
var hKD=e_[x[0]].j
var oLD=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'class',1,'scrollY',2],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,4,e,s,gg)){cMD.wxVkey=1
}
cMD.wxXCkey=1
_(r,oLD)
_ic(x[1],e_,x[0],e,s,r,gg);
hKD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/actor/photo/index.wxml'] = [$gwx33_XC_2, './pages/actor/photo/index.wxml'];else __wxAppCode__['pages/actor/photo/index.wxml'] = $gwx33_XC_2( './pages/actor/photo/index.wxml' );
	;__wxRoute = "pages/actor/photo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/actor/photo/index.js";define("pages/actor/photo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/utils"),i=(t=e)&&t.__esModule?t:{default:t},o=require("../static/_labelName"),s=require("../scripts/actor"),a=getApp();a.MoviePage({val_cid:"c_movie_5w2mvlfd",onLoad:function(t){this.options=t,t.actorId=t.userId,wx.setNavigationBarTitle({title:t.userName||"影人相册"}),this.loading(!0),this.getPhotos()},onPullDownRefresh:function(){this.getPhotos()},onShareAppMessage:function(){var t=this.options.userName,e=i.default.forwardShareURL(),o=t?t+"的相册":"影人相册";return this.stats("b_movie_9414mky5_mc"),{path:e,title:o}},getPhotos:function(){var t=this;(0,s.getInformation)("/mmdb/v7/celebrity/"+this.options.userId+"/photos.json",{type:0}).then((function(e){t.loading(!1),wx.stopPullDownRefresh(),t.photos=a.getPropSafely("photos",e,[]).map((function(t){return t.tlink=a.img(t.tlink,{c:0,w:100,h:100}),t.olink=t.olink.replace(/\/w\.h/,""),t.tlink=t.tlink.indexOf("@")>=0?t.tlink.replace("@","@1sc%7C"):t.tlink+"@1sc",t})),t.setPageData()})).catch((function(e){t.reportError(e)}))},setPageData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(this.photos){this.page=t;var e=(t+1)*o.PAGE_SIZE,i=this.photos.slice(0,Math.min(e,this.photos.length));this.setData({photos:i})}},imagePreview:function(t){var e=t.currentTarget.dataset.url;wx.previewImage({current:e,urls:this.photos.map((function(t){return t.olink}))})},loadMore:function(){this.page=this.page||0,this.photos&&(this.page+1)*o.PAGE_SIZE<this.photos.length&&this.setPageData(this.page+1)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/actor/photo/index.js'});require("pages/actor/photo/index.js");