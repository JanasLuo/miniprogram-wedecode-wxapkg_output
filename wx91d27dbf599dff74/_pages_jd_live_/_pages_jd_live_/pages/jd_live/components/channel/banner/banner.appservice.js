$gwx83_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_1 || [];
function gz$gwx83_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChange'])
Z([3,'swiper'])
Z([3,'400'])
Z([3,'3000'])
Z([[7],[3,'list']])
Z([3,'bannerId'])
Z([a,[3,'swiper-item-container '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'swiper-item-container_active'],[1,'']]])
Z([[2,'!=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'bannerType']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_1=true;
var x=['./pages/jd_live/components/channel/banner/banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_1_1()
var oP=_mz(z,'swiper',['autoplay',-1,'circular',-1,'bind:change',0,'class',1,'duration',1,'interval',2],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_n('view')
_rz(z,cW,'class',6,cT,fS,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,7,cT,fS,gg)){oX.wxVkey=1
}
var lY=_v()
_(cW,lY)
if(_oz(z,8,cT,fS,gg)){lY.wxVkey=1
}
oX.wxXCkey=1
lY.wxXCkey=1
_(hU,cW)
return hU
}
xQ.wxXCkey=2
_2z(z,4,oR,e,s,gg,xQ,'item','index','bannerId')
_(r,oP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = [$gwx83_XC_1, './pages/jd_live/components/channel/banner/banner.wxml'];else __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = $gwx83_XC_1( './pages/jd_live/components/channel/banner/banner.wxml' );
	;__wxRoute = "pages/jd_live/components/channel/banner/banner";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/channel/banner/banner.js";define("pages/jd_live/components/channel/banner/banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),n=e(require("../../../self_npm/miniprogram-computed/index")),r=e(require("../../../utils/jumpUtils")),i=e(require("../../../utils/mping")),a=require("../../../behaviors/exposureBP");new t.JDComponent({properties:{list:{type:Array,value:[]},floor:{type:Number,value:0}},behaviors:[(0,a.exposureBP)(".swiper-item","exposureBanner"),n.default],data:{current:0},computed:{showLiveIcon:function(e){var t=e.current,n=e.list;return!(!n[t]||!n[t].bannerType||2!==n[t].bannerType||1!==n[t].status)}},methods:{exposureBanner:function(e){var t=this.properties.floor,n=e.dataset,r=n.detail,i=n.position,a=r.bannerId,o={eventId:"WJDLive_List_BannerExpo",payload:{floor:t,position:i,item:r}};this.triggerEvent("exposure",{eventOption:o,eventId:"WJDLive_List_BannerExpo_"+a+"_"+t+"_"+i},{bubbles:!0})},onChange:function(e){this.setData({current:e.detail.current})},onTap:function(e){var t=e.target.dataset,n=t.detail,a=t.position,o=n.bannerType,s=n.liveId,u=n.jump,p="";p=2===o?r.default.navigateToLiveRoom({liveId:s}):r.default.navigateToH5({page:u}),i.default.click({eventId:"WJDLive_List_Banner",payload:{position:a,item:n},target:p,event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/channel/banner/banner.js'});require("pages/jd_live/components/channel/banner/banner.js");