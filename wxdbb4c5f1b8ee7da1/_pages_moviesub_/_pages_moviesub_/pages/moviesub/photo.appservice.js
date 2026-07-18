$gwx23_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_2 || [];
function gz$gwx23_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'photosMap']],[[7],[3,'type']]]],[[2,'!'],[[6],[[6],[[7],[3,'photosMap']],[[7],[3,'type']]],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_2=true;
var x=['./pages/moviesub/photo.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_2_1()
var aRB=e_[x[0]].j
var tSB=_v()
_(r,tSB)
if(_oz(z,0,e,s,gg)){tSB.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
tSB.wxXCkey=1
aRB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/photo.wxml'] = [$gwx23_XC_2, './pages/moviesub/photo.wxml'];else __wxAppCode__['pages/moviesub/photo.wxml'] = $gwx23_XC_2( './pages/moviesub/photo.wxml' );
	;__wxRoute = "pages/moviesub/photo";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/photo.js";define("pages/moviesub/photo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../scripts/utils"),i=(t=e)&&t.__esModule?t:{default:t},a=getApp();a.MoviePage({val_cid:"c_uae3od3",data:{types:[],index:0,type:0,photosMap:{},previewMap:{}},onLoad:function(t){var e=this;this.options=t;var i=t.movieName,a=t.movieId,o=t.type,n=void 0===o?0:o;wx.setNavigationBarTitle({title:i}),this.loading(!0),this.setData({movieId:a,type:+n},(function(){e.getTypes(),e.getPhotos()}))},onPullDownRefresh:function(){this.getTypes(),this.getPhotos()},onShareAppMessage:function(){var t=this.options.movieName,e=this.data,a=e.movieId,o=e.type,n={path:i.default.forwardShareURL("pages/moviesub/photo?movieId="+a+"&movieName="+t+"&type="+o),title:t+"的视频和剧照"};return this.stats("b_movie_y8yj9hb7_mc"),n},typeChangeHandler:function(t){var e=t.currentTarget.dataset.index||t.detail.current;e=+e||0,this.setData({index:e,type:this.data.types[e].type}),this.data.photosMap[this.data.type]||this.getPhotos()},getTypes:function(){var t=this;return a.request().get("/mmdb/movie/photos/"+this.options.movieId+"/types.json").header({"content-type":"application/json"}).query({channelId:a.channelId}).host("api").end().then((function(e){e.body.data.types.length&&t.stats("view","b_movie_qwichfqm_mv"),t.setData({types:e.body.data.types})})).catch(this.handleError.bind(this,"page"))},getPhotos:function(){var t=this,e=this.data.type;return a.request().get("/mmdb/movie/photos/"+this.options.movieId+"/list.json").header({"content-type":"application/json"}).query({type:e,channelId:a.channelId}).host("api").end().then((function(i){t.loading(!1),wx.stopPullDownRefresh();var o=t.data,n=o.photosMap,s=o.previewMap,p=o.index,r=[];n[e]=i.body.data.photos.map((function(t){return t.tlink=a.img(t.tlink,100,100),t.olink=a.img(t.olink.replace(/\/w\.h/,""),{w:750,e:0,c:0}),r.push(t.olink),t})),s[e]=r,t.setData({index:p,photosMap:n,previewMap:s},(function(){return t.viewReport()}))})).catch(this.handleError.bind(this))},imagePreview:function(t){var e=t.currentTarget.dataset.url,i=this.data,a=i.previewMap,o=i.type;wx.previewImage({current:e,urls:a[o]})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/photo.js'});require("pages/moviesub/photo.js");