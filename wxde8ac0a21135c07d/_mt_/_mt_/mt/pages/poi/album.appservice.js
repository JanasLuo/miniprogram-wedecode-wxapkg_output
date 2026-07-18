$gwx16_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_53 || [];
function gz$gwx16_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'swiperChange'])
Z([[7],[3,'activeIndex']])
Z([a,[3,'height: '],[[7],[3,'albumHeigh']],[3,'px']])
Z([[7],[3,'album']])
Z([[7],[3,'index']])
Z([3,'poi-album-list'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'pic'])
Z([[6],[[7],[3,'item']],[3,'pics']])
Z(z[4])
Z([3,'previewImg'])
Z([3,'pic-view'])
Z(z[4])
Z(z[1])
Z([3,'listImgErr'])
Z([3,'poi-pic'])
Z([[6],[[7],[3,'pic']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_53=true;
var x=['./mt/pages/poi/album.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_53_1()
var l18=_mz(z,'swiper',['bindchange',0,'current',1,'style',1],[],e,s,gg)
var a28=_v()
_(l18,a28)
var t38=function(b58,e48,o68,gg){
var o88=_mz(z,'scroll-view',['enableBackToTop',-1,'scrollY',-1,'class',5,'style',1],[],b58,e48,gg)
var f98=_v()
_(o88,f98)
var c08=function(oB9,hA9,cC9,gg){
var lE9=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-tagindex',3],[],oB9,hA9,gg)
var aF9=_mz(z,'image',['lazyLoad',-1,'binderror',14,'class',1,'src',2],[],oB9,hA9,gg)
_(lE9,aF9)
_(cC9,lE9)
return cC9
}
f98.wxXCkey=4
_2z(z,8,c08,b58,e48,gg,f98,'pic','index','{{index}}')
_(o68,o88)
return o68
}
a28.wxXCkey=4
_2z(z,3,t38,e,s,gg,a28,'item','index','{{index}}')
_(r,l18)
var tG9=_n('mt-back')
_(r,tG9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/album.wxml'] = [$gwx16_XC_53, './mt/pages/poi/album.wxml'];else __wxAppCode__['mt/pages/poi/album.wxml'] = $gwx16_XC_53( './mt/pages/poi/album.wxml' );
	;__wxRoute = "mt/pages/poi/album";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/poi/album.js";define("mt/pages/poi/album.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../../config.js"),r=require("../../../utils/util.js"),s=(require("../../../utils/lx.js"),require("../../../utils/pt-report.js")),c=s.recordAction,o=s.reduceAction,u=getApp(),p="album-image-render";a({data:{activeIndex:"",album:[],albumHeigh:i.getSystemInfoSync().windowHeight-50,imgheights:{}},swiperChange:function(e){this.setData({activeIndex:e.detail.current})},imageLoad:function(e){var t=e.detail.width,i=e.detail.height,a=e.currentTarget.dataset.index,n=(i=750/(t/i),this.data.imgheights);n[a]=i,this.setData({imgheights:n})},onLoad:function(t){e=t.id;var a=this;this.getAlbum({poiId:e},(function(e){if(c(p,{type:"render"}),e instanceof Array){var t=new Map;(e=e||[]).forEach((function(e){if(e.typeName){var i=t.get(e.typeId);if(i)i.pics.push(e),t.set(e.typeId,{typeName:e.typeName,pics:i.pics});else{var a=[];a.push(e),t.set(e.typeId,{typeName:e.typeName,pics:a})}}})),t.set(100,{typeName:"全部",pics:e});var n=[];t.forEach((function(e,t){var i={typeId:t,typeName:e.typeName,pics:e.pics};n.push(i)}));var r=n.map((function(e){return e.pics.map((function(e){return e.url}))}));a.setData({album:n,activeIndex:0,albumUrls:r},(function(){o(p,{type:"render",val:1})}))}else i.showToast({title:"数据读取失败,即将返回首页",icon:"none",duration:1500,success:function(){setTimeout((function(){o(p,{type:"render",val:0}),i.hideToast(),i.reLaunch({url:"/index/pages/mt/mt"})}),1500)}})}))},checkTab:function(e){var t=e.currentTarget.dataset.index;this.setData({activeIndex:t})},onReady:function(){},onShow:function(){u.lxPvReport(r.getCid()),i.setNavigationBarTitle({title:"商家相册"})},closeBigImg:function(){this.setData({showBig:!1})},getSwiperPics:function(e){var i=this.data.album[this.tagIndex].pics,a=i.slice(e-5>0?e-5:0,e),n=i.slice(e+1,e+1+5),r=[].concat(t(a),[i[e]],t(n));console.log("picsPart1",a),console.log("picsPart2",n);var s=5;return a.length<5&&(s=a.length),{swiperPics:r,currentIndex:s}},previewImg:function(e){var t=e.currentTarget.dataset,a=+t.index,n=+t.tagindex,r=this.data.album[n].pics,s=this.data.albumUrls[n];i.previewImage({_mt:{sceneToken:"pt-6cc65e4bf0173693"},current:r[a].url,urls:s})},getAlbum:function(e,t,a){var s=this,c=n.poiAlunmApi,o=e.poiId?e.poiId:o;i.showToast({title:"数据读取中.",icon:"loading",duration:1e4}),r.request({url:"".concat(c).concat(o),mtsi:!0,success:function(e){i.hideToast(),t&&t.call(s,e.data)},fail:function(e){a&&a.call(s,e),u.showErrTip("数据读取失败,请重试")}})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/poi/album.js'});require("mt/pages/poi/album.js");