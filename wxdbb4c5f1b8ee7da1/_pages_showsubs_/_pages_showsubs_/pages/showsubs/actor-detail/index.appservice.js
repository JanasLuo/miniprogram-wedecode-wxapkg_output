$gwx14_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_14 || [];
function gz$gwx14_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'actorDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_14=true;
var x=['./pages/showsubs/actor-detail/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_14_1()
var cKF=e_[x[0]].j
var oLF=_v()
_(r,oLF)
if(_oz(z,0,e,s,gg)){oLF.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oLF.wxXCkey=1
cKF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/actor-detail/index.wxml'] = [$gwx14_XC_14, './pages/showsubs/actor-detail/index.wxml'];else __wxAppCode__['pages/showsubs/actor-detail/index.wxml'] = $gwx14_XC_14( './pages/showsubs/actor-detail/index.wxml' );
	;__wxRoute = "pages/showsubs/actor-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/actor-detail/index.js";define("pages/showsubs/actor-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_movie_i2gn0hld",data:{actorDetail:null,playRolesStr:""},onLoad:function(t){this.setData({options:t}),this.getActorDetails()},preview:function(t){var e=(t.currentTarget.dataset||{}).src,r=this.data.actorDetail.moreImages.map((function(t){return t.src}));wx.previewImage({urls:r,current:e})},getActorDetails:function(){var e=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(a,o){try{var i=e[a](o),s=i.value}catch(t){return void r(t)}if(!i.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function r(){var n,a,o,i,s,u;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return n=e.data.options.id,r.next=3,t.request().get("/maoyansh/myshow/ajax/cast/"+n).end().then((function(t){return t.body}));case 3:if(a=r.sent,o=a.data,i=a.code,s=a.msg,200===i){r.next=10;break}return wx.showToast({title:s||"喵～出错了",icon:"none",duration:3e3}),r.abrupt("return");case 10:o.brief=o.brief||"暂无介绍",o.makeUpPhotoCut=t.img(o.makeUpPhoto,{w:144,h:192}),o.moreImages=(o.moreImages||[]).map((function(e){return{srcCutUrl:t.img(e,{w:228,h:228}),src:e}})),u=(o.playRole||[]).join("，"),e.setData({actorDetail:o,playRolesStr:u});case 15:case"end":return r.stop()}}),r,e)})))()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/actor-detail/index.js'});require("pages/showsubs/actor-detail/index.js");