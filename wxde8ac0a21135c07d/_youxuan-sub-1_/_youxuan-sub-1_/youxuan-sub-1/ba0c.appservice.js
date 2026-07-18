$gwx44_XC_130=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_130 || [];
function gz$gwx44_XC_130_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_130_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_130_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_130_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'position:relative;'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_130_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_130_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_130=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_130=true;
var x=['./youxuan-sub-1/ba0c.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_130_1()
var tOZB=_n('view')
_rz(z,tOZB,'style',0,e,s,gg)
var bQZB=_n('slot')
_(tOZB,bQZB)
var ePZB=_v()
_(tOZB,ePZB)
if(_oz(z,1,e,s,gg)){ePZB.wxVkey=1
}
ePZB.wxXCkey=1
_(r,tOZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_130";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_130();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-1/ba0c.wxml'] = [$gwx44_XC_130, './youxuan-sub-1/ba0c.wxml'];else __wxAppCode__['youxuan-sub-1/ba0c.wxml'] = $gwx44_XC_130( './youxuan-sub-1/ba0c.wxml' );
	;__wxRoute = "youxuan-sub-1/ba0c";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-1/ba0c.js";define("youxuan-sub-1/ba0c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=e().yx_req("./b8a1.js")(t),i=e(),r="PROD",n="PREVIEW",o="FORMAL";a({properties:{title:String,share:Object,color:String,colorTimeSwithch:Boolean,colorGroup:Array,shoppingCartBar:Boolean,lancer:Object,configIds:Array,shareTempId:String,path:String,shareBoothId:String,imageUrl:Object,imageReliefUrl:Object,cShowName:String,effectTime:Array,backToTopSwitch:Boolean,channels:Array},data:{showTip:!1,pageType:"",pageId:"",isHidden:!0,pageBgColor:""},pageLifetimes:{show:function(){},hide:function(){},resize:function(){}},attached:function(){this.initLancer();var e=this.data,t=e.share,a=e.shareTempId,i=e.title,r=e.path,n=e.shareBoothId,o=e.imageUrl,h=e.imageReliefUrl;this.lancer.getImagesByConfigIds=this.getImagesByConfigIds();var s;s=o&&h?{shareTempId:a,title:i,path:r,shareBoothId:n,imageUrl:o,imageReliefUrl:h}:t,this.updateShareInfo(s)},ready:function(){this.setData({isHidden:!1});var e=this.data.lancer.pageInfo.pageId,t=function(e){var t,a,i=e.split("-"),h=i.length;if(2===h)t=r,a=o;else if(3===h){var s=i[0];"preview"===i[1]?(t=r,a=n):(t=s,a=o)}else 4===h&&(t=i[0],"preview"===i[2]&&(a=n));return{env:t,type:a}}(e),a=t.env,i=t.type;return a!==r?this.setData({pageId:e,pageType:"测试",showTip:!0}):i!==o?this.setData({pageId:e,pageType:"预览",showTip:!0}):void 0},methods:{initLancer:function(){this.appLancer=i.Lancer,this.lancer=this.appLancer.config,this.log=this.lancer.log,this.get=this.lancer.get,this.yxEnv=this.lancer.yxEnv,this.isWXMT=this.yxEnv.isWXMT},hideTip:function(){this.setData({showTip:!1})},updateShareInfo:function(e){var t=this,a=e||{},i=a.shareBoothId,r=a.imageUrl,n=a.title,o=a.shareTempId,h=a.path,s=a.imageReliefUrl;n=n||this.data.cShowName;var c,g=this.lancer.getImagesByConfigIds,d="scene="+this.data.lancer.pageInfo.pageId+"&from=share";if(c=this.true?h||"pages/index/index?protocol="+encodeURIComponent("igrocery://www.grocery.com/lancer?"+d):h||"/subPackages/lancer/index?"+d,i&&r&&o){if("string"==typeof r)return void this.getShareImage().then((function(e){t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:e||s})}));if(r&&r.configId)return void(g&&g.then((function(e){t.getShareImage(e[r.configId]).then((function(a){a?t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:a}):t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:e[s.configId]||s.url})}))})));this.getShareImage().then((function(e){e?t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:e}):s.configId?g&&g.then((function(e){t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:e[s.configId]||s.url})})):t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:s.url})}))}else s.configId?g&&g.then((function(e){t.data.lancer.updateShareInfo({title:n,path:c,imageUrl:e[s.configId]||s.url})})):this.data.lancer.updateShareInfo({title:n,path:c,imageUrl:s.url})},getImagesByConfigIds:function(){return new Promise((function(e){e({})}))},getShareImage:function(e){var t=this.data,a=t.shareBoothId,r=t.shareTempId,n=t.imageUrl;return a||r||n||(a=this.data.share.shareBoothId,r=this.data.share.shareTempId,n=this.data.share.imageUrl),this.get({url:"/theme/booth/shareActivityPage",params:{poiId:i.$poi.getPoiId(),poiIdStr:i.$poi.getPoiIdStr(),boothId:a,templateId:r,backGroundPic:e||n.url||n}}).then((function(e){return e.picUrl})).catch((function(){return""}))}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-1/ba0c.js'});require("youxuan-sub-1/ba0c.js");