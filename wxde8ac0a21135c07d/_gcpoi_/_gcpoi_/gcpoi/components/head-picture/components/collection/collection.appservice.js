$gwx49_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_14 || [];
function gz$gwx49_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCollect'])
Z([a,[3,'collect-icon '],[[2,'?:'],[[7],[3,'bigIcon']],[1,'collect-icon-big'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSideBarCollect']],[1,'side-bar-collect-icon'],[[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-icon'],[1,'']]]])
Z([[2,'?:'],[[7],[3,'isCollected']],[[7],[3,'activeCollectIcon']],[[7],[3,'defaultCollectIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_14=true;
var x=['./gcpoi/components/head-picture/components/collection/collection.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_14_1()
var oLF=_n('form')
_rz(z,oLF,'bindsubmit',0,e,s,gg)
var lMF=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(oLF,lMF)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/head-picture/components/collection/collection.wxml'] = [$gwx49_XC_14, './gcpoi/components/head-picture/components/collection/collection.wxml'];else __wxAppCode__['gcpoi/components/head-picture/components/collection/collection.wxml'] = $gwx49_XC_14( './gcpoi/components/head-picture/components/collection/collection.wxml' );
	;__wxRoute = "gcpoi/components/head-picture/components/collection/collection";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/head-picture/components/collection/collection.js";define("gcpoi/components/head-picture/components/collection/collection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),e=require("../../../../utils/util.js"),o=getApp(),a="https://apimobile.meituan.com/group/v1/user/";Component({properties:{oId:{type:String},type:{type:Number},uniqueType:{type:Number},bigIcon:{type:Boolean,value:!1},defaultCollectIcon:{type:String,value:"https://p0.meituan.net/ingee/c1a4a6a226ef98fd7fa5b0b2f36b43c61918.png"},activeCollectIcon:{type:String,value:"https://p0.meituan.net/ingee/b984b19e88badec764216f43ec19ce4e1357.png"},isSideBarCollect:{type:Boolean,value:!1},isBottomTabs:{type:Boolean,value:!1}},externalClasses:["collection-icon-class"],attached:function(){this.triggerEvent("topBarCollentMV")},observers:{oId:function(){console.log("oId",this.properties.oId),this.getCollectStatus(this.properties.oId)}},data:{isCollected:!1},methods:{handleCollect:function(){var n=this,i=[],s=[];i.push(this.properties.oId),s.push("".concat(this.properties.oId,"_").concat(this.properties.uniqueType)),this.getToken().then((function(l){if(l)if(n.data.isCollected){var c="".concat(a).concat(o.globalData.userId,"/delCollections");o.getCityInfo().then((function(a){e.request({url:c,data:{token:o.globalData.token,ci:a.id,type:n.properties.type,ids:i,deleteIds:s},method:"POST",type:"form",success:function(e){e&&e.data&&1==e.data.code&&(t.showToast({image:"../../../../imgs/pop_star.png",title:"取消收藏成功"}),n.setData({isCollected:!1}))}})}))}else{var r="".concat(a).concat(o.globalData.userId,"/addCollections");o.getCityInfo().then((function(a){e.request({url:r,data:{token:o.globalData.token,ci:a.id,type:n.properties.uniqueType,ids:i},type:"form",method:"POST",success:function(e){e&&e.data&&1==e.data.code&&(t.showToast({image:"../../../../imgs/pop_star_hot.png",title:"收藏成功"}),n.setData({isCollected:!0}))}})}))}else o.accountSDK.login((function(){n.getCollectStatus(n.properties.oId)}));n.triggerEvent("handleCollect",{isCollected:!n.data.isCollected})}))},getCollectStatus:function(t){var n=this,i=[];i.push(t),this.getToken().then((function(s){if(s){var l="".concat(a).concat(o.globalData.userId,"/checkCollections");e.request({url:l,query:{token:o.globalData.token,type:n.properties.uniqueType,ids:i},method:"GET",success:function(e){if(e&&e.data&&1==e.data.code){var o=!1;e.data.data instanceof Array&&(o=e.data.data.filter((function(e){return e==t})).length>0),n.setData({isCollected:o})}}})}else n.setData({isCollected:!1})}))},getToken:function(){var t=o.globalData.token;return new Promise((function(e,a){t?e(t):o.getAuthInfo().then((function(){e(o.globalData.token)}))}))}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/head-picture/components/collection/collection.js'});require("gcpoi/components/head-picture/components/collection/collection.js");