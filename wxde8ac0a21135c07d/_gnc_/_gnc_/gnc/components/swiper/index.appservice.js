$gwx11_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_21 || [];
function gz$gwx11_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showSwiper']])
Z([3,'swiper-container'])
Z([[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]])
Z([[7],[3,'imageList']])
Z([3,'*this'])
Z([3,'handleClickImage'])
Z([3,'swiper-item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'imageList']],[1,0]])
Z([[6],[[6],[[7],[3,'imageList']],[1,0]],[3,'imageUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_21=true;
var x=['./gnc/components/swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_21_1()
var cPE=_v()
_(r,cPE)
if(_oz(z,0,e,s,gg)){cPE.wxVkey=1
var hQE=_n('view')
_rz(z,hQE,'class',1,e,s,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,2,e,s,gg)){oRE.wxVkey=1
var cSE=_v()
_(oRE,cSE)
var oTE=function(aVE,lUE,tWE,gg){
var bYE=_mz(z,'image',['bindtap',5,'class',1,'data-item',2,'src',3],[],aVE,lUE,gg)
_(tWE,bYE)
return tWE
}
cSE.wxXCkey=4
_2z(z,3,oTE,e,s,gg,cSE,'item','index','*this')
}
else{oRE.wxVkey=2
var oZE=_mz(z,'image',['bindtap',9,'class',1,'data-item',2,'src',3],[],e,s,gg)
_(oRE,oZE)
}
oRE.wxXCkey=1
oRE.wxXCkey=3
oRE.wxXCkey=3
_(cPE,hQE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components/swiper/index.wxml'] = [$gwx11_XC_21, './gnc/components/swiper/index.wxml'];else __wxAppCode__['gnc/components/swiper/index.wxml'] = $gwx11_XC_21( './gnc/components/swiper/index.wxml' );
	;__wxRoute = "gnc/components/swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components/swiper/index.js";define("gnc/components/swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),t=require("../../../utils/lx.js"),i=require("../../wxs/common.js"),a="c_98sgv6nc";Component({options:{styleIsolation:"apply-shared"},properties:{bannerData:{type:Array,default:function(){return[]}}},observers:{bannerData:function(e){var i=[];e.forEach((function(e,r){var o=e.staticMaterialContext||{},n=o.imageUrl,c=o.jumpUrl,s=e.bizDotMap||{},d=s.activityId,l=s.flowId,u=s.resourceLocationId,p={imageUrl:n,jumpUrl:c,activityId:d,flowId:l,resourceLocationId:u,index:r};i.push(p),t.moduleView("b_gc_3p175h7v_mv",{index:r,activityId:d,flowId:l,resourceLocationId:u,url:c},{cid:a})})),this.setData({imageList:i,showSwiper:i.length})}},data:{showSwiper:!1,imageList:[],indicatorDots:!0,interval:5e3,duration:500},methods:{handleCloseSwiper:function(e){this.setData({showSwiper:!1})},handleClickImage:function(r){var o=r.target.dataset.item,n=o.jumpUrl,c=o.activityId,s=o.flowId,d=o.resourceLocationId,l=o.index;t.moduleClick("b_gc_3p175h7v_mc",{index:l,activityId:c,flowId:s,resourceLocationId:d,url:n},{cid:a});var u=i.formatUrl(n||"");e.navigateTo({url:u})}}});
},{isPage:false,isComponent:true,currentFile:'gnc/components/swiper/index.js'});require("gnc/components/swiper/index.js");