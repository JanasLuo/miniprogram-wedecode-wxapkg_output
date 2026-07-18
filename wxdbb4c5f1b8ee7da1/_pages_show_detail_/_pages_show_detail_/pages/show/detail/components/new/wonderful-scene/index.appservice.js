$gwx16_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_47 || [];
function gz$gwx16_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindSwiperChange'])
Z([3,'height: 100%'])
Z([[7],[3,'list']])
Z([3,'photoUrl'])
Z([3,'itemClick'])
Z([3,'video-item'])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_47=true;
var x=['./pages/show/detail/components/new/wonderful-scene/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_47_1()
var e6K=_mz(z,'swiper',['bindchange',0,'style',1],[],e,s,gg)
var b7K=_v()
_(e6K,b7K)
var o8K=function(o0K,x9K,fAL,gg){
var hCL=_mz(z,'view',['catchtap',4,'class',1,'data-index',2],[],o0K,x9K,gg)
var oDL=_v()
_(hCL,oDL)
if(_oz(z,7,o0K,x9K,gg)){oDL.wxVkey=1
}
oDL.wxXCkey=1
_(fAL,hCL)
return fAL
}
b7K.wxXCkey=2
_2z(z,2,o8K,e,s,gg,b7K,'item','index','photoUrl')
_(r,e6K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxml'] = [$gwx16_XC_47, './pages/show/detail/components/new/wonderful-scene/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/wonderful-scene/index.wxml'] = $gwx16_XC_47( './pages/show/detail/components/new/wonderful-scene/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/wonderful-scene/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/wonderful-scene/index.js";define("pages/show/detail/components/new/wonderful-scene/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}return Array.from(e)}var t=require("miniprogram-computed"),r=getApp();r.MovieComponent({behaviors:[t],properties:{videoList:Array,photoStageList:Array,performanceId:Number},data:{swiperIndex:0,list:[]},watch:{"videoList, photoStageList":function(t,i){var a=[].concat(e(t),e(i)).map((function(e){return e.photoUrl=r.img(e.photoUrl,{w:750,h:320}),e}));this.setData({list:a})}},ready:function(){var e=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function i(a,n){try{var o=t[a](n),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.stats("view","b_movie_6id8y3ve_mv",{performance_id:e.data.performanceId});case 1:case"end":return t.stop()}}),t,e)})))()},methods:{bindSwiperChange:function(e){var t=e.detail.current;this.setData({swiperIndex:t})},goToPhoto:function(){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_6id8y3ve_mc",performance_id:this.data.performanceId}}),this.stats("b_movie_6id8y3ve_mc",{performance_id:this.data.performanceId});var e="/pages/showsubs/photo/index?id="+this.data.performanceId;r.goto(e)},itemClick:function(e){this.setTag("movie",{c_c21utqjf:{bid:"b_movie_6id8y3ve_mc",performance_id:this.data.performanceId}}),this.stats("b_movie_6id8y3ve_mc",{performance_id:this.data.performanceId});var t=e.currentTarget.dataset.index,i=this.data.list[t];if(1===i.type){var a="/pages/showsubs/video/index?id="+this.data.performanceId+"&vid="+i.id;r.goto(a)}else{var n=this.data.photoStageList.map((function(e){return e.photoUrl}));if(void 0===n)return;wx.previewImage({current:n[t],urls:n})}}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/wonderful-scene/index.js'});require("pages/show/detail/components/new/wonderful-scene/index.js");