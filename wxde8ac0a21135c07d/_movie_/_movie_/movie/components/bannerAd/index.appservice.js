$gwx15_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_0 || [];
function gz$gwx15_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'banners']],[3,'length']])
Z([3,'onBannerChange'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'positionId']],[1,'2443']],[1,'banner-swiper'],[1,'']])
Z([3,'0'])
Z([3,'rgba(255,255,255,0.9)'])
Z([3,'rgba(255,255,255,0.4)'])
Z([3,'height:160rpx'])
Z([[7],[3,'banners']])
Z([[6],[[7],[3,'item']],[3,'link']])
Z([3,'onTapAdBanner'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'positionId']],[1,'2443']],[1,'banner-swiper-item'],[1,'']])
Z([[7],[3,'index']])
Z(z[8])
Z([3,'banner-img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_0=true;
var x=['./movie/components/bannerAd/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_0_1()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
var aJC=_mz(z,'swiper',['autoplay',-1,'circular',-1,'indicatorDots',-1,'bindchange',1,'class',1,'current',2,'indicatorActiveColor',3,'indicatorColor',4,'style',5],[],e,s,gg)
var tKC=_v()
_(aJC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_mz(z,'swiper-item',['catchtap',9,'class',1,'data-index',2,'data-url',3],[],oNC,bMC,gg)
var cRC=_mz(z,'image',['class',13,'mode',1,'src',2],[],oNC,bMC,gg)
_(fQC,cRC)
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=4
_2z(z,7,eLC,e,s,gg,tKC,'item','index','{{item.link}}')
_(lIC,aJC)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/components/bannerAd/index.wxml'] = [$gwx15_XC_0, './movie/components/bannerAd/index.wxml'];else __wxAppCode__['movie/components/bannerAd/index.wxml'] = $gwx15_XC_0( './movie/components/bannerAd/index.wxml' );
	;__wxRoute = "movie/components/bannerAd/index";__wxRouteBegin = true;__wxAppCurrentFile__="movie/components/bannerAd/index.js";define("movie/components/bannerAd/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../scripts/global.js"),e=require("../../scripts/stats2.js"),a={};Component({properties:{positionId:String,cinemaId:String,movieId:String},data:{banners:null},lifetimes:{ready:function(){var t=this;Promise.resolve(i.$location).then((function(t){if(!t||!t.city)return i.initCity()})).then((function(){t.initReport(),t.fetchData()}))},detached:function(){a.stats=null}},pageLifetimes:{show:function(){this.reported={},(0===this.current||this.current)&&this.reportModuleView(this.current)}},methods:{fetchData:function(){var t=this,e=i.$location||{},a=e.city,n=void 0===a?{}:a,o=e.locationCity,r=void 0===o?{}:o;i.request().get("/proxy/api/position/detail").query({ci:n.id,gpsCi:r.id,clientType:"wechat_small_program",channelId:i.channelId,userid:i.$user&&i.$user.userId,uuid:i.$uuid,positionIds:this.data.positionId,cinemaId:this.data.cinemaId||"",movieId:this.data.movieId||""}).header({"content-type":"application/json","x-host":"http://ad-admin.movie.vip.sankuai.com"}).end().then((function(i){if(200!==!i.statusCode&&i.body.data&&i.body.data[0]){var e=i.body.data[0].config;e&&e.length&&(t.setData({banners:e}),t.reportModuleView(0))}}))},initReport:function(){this.extra={movie_id:this.data.movieId||"",cinemaid:this.data.cinemaId||"",ci:i.$location&&i.$location.city&&i.$location.city.id,positionId:this.data.positionId},e({channel:"movie",appnm:"group_wxapp",noPending:!0,uid:function(){return i.$user.userId}})(a)},reportModuleView:function(i){if(this.reported=this.reported||{},!this.reported[i]&&this.data.banners&&this.data.banners[i]&&a&&a.stats&&"function"==typeof a.stats){var e=this.data.banners[i];a.stats("view","b_cy70t5em",t(t({},this.extra),{},{ad_id:e.adId,materialId:e.materialId}),{cid:"c_hw1gt8n5",category:"rediantong"}),"1378"===this.data.positionId&&a.stats("view","b_movie_coxobzzh_mv",{index:0,custom:{url:e.link}},{category:"movie"}),this.reported[i]=!0}},onBannerChange:function(t){this.current=t.detail.current,this.reportModuleView(this.current)},onTapAdBanner:function(e){var n=e.currentTarget.dataset,o=n.url,r=n.index,s=o;/^https?:\/\//.test(s)&&(s+=-1===s.indexOf("?")?"?from=mtwxapp":"&from=mtwxapp",s="/index/pages/h5/h5?f_token=1&f_openId=1&f_pos=1&f_ci=1&weburl=".concat(encodeURIComponent(s))),i.goto(s);var d=this.data.banners[r];d&&(a.stats("b_xmm5sgjk",t(t({},this.extra),{},{ad_id:d.adId,materialId:d.materialId}),{cid:"c_hw1gt8n5",category:"rediantong"}),"1378"===this.data.positionId&&a.stats("b_movie_coxobzzh_mc",{index:r,custom:{url:o}},{category:"movie"}))}}});
},{isPage:false,isComponent:true,currentFile:'movie/components/bannerAd/index.js'});require("movie/components/bannerAd/index.js");