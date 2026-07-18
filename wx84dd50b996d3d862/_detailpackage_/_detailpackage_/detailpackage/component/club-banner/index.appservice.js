$gwx7_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_8 || [];
function gz$gwx7_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'imageList']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]]])
Z([a,[3,'car-banner '],[[2,'?:'],[[2,'&&'],[[7],[3,'imageList']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]]],[1,''],[1,'nopad']]])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'px;']])
Z(z[2][2])
Z([[2,'&&'],[[7],[3,'swiperHeight']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_8=true;
var x=['./detailpackage/component/club-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_8_1()
var oBB=_v()
_(r,oBB)
if(_oz(z,0,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,3,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,4,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(oBB,lCB)
}
oBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/club-banner/index.wxml'] = [$gwx7_XC_8, './detailpackage/component/club-banner/index.wxml'];else __wxAppCode__['detailpackage/component/club-banner/index.wxml'] = $gwx7_XC_8( './detailpackage/component/club-banner/index.wxml' );
	;__wxRoute = "detailpackage/component/club-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="detailpackage/component/club-banner/index.js";define("detailpackage/component/club-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator");Component({properties:{list:{type:Array,value:[],observer:function(t){t.length>0&&t&&this.getSwiperHeight(t)}},autoplay:{type:Boolean,value:!1},indicator:{type:Boolean,value:!0}},data:{current:1,swiperHeight:getApp().globalData.windowWidth/3*4,imageList:[]},methods:{swiperChange:function(t){var e=t.detail.current;this.setData({current:e+1})},toPreview:function(t){var e=this.data.imageList.map((function(t){return t.url})),r=t.currentTarget.dataset.item.url;wx.previewImage({current:r,urls:e})},getSwiperHeight:function(r){var i=this;return e(t().mark((function e(){var a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.getImgHighEst(r);case 2:a=t.sent,i.setData({swiperHeight:a});case 4:case"end":return t.stop()}}),e)})))()},getImgHighEst:function(t){var e=this,r=getApp().globalData.windowWidth;return new Promise((function(i,a){var n=r/.75,s=0,h=0,o=0,u=t.map((function(t){return t.showType=0,t.isloaded=!1,t}));e.setData({imageList:u}),t.forEach((function(a,g){e.getImageAttr(a).then((function(a){var c=a.width/a.height,p=r/c;p>h&&(h=p),h>n?(s=n,h=n,u[g].showType=1):s=h,o++,u[g].isloaded=!0,o==t.length&&(e.setData({imageList:u}),i(s))}))}))}))},getImageAttr:function(t){return new Promise((function(e){t.attr&&t.attr.width&&t.attr.height?e({width:t.attr.width,height:t.attr.height}):wx.getImageInfo({src:t.url,success:function(t){e({width:t.width,height:t.height})},fail:function(t){e({width:0,height:0})}})}))}}});
},{isPage:false,isComponent:true,currentFile:'detailpackage/component/club-banner/index.js'});require("detailpackage/component/club-banner/index.js");