$gwx96_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_30 || [];
function gz$gwx96_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([[7],[3,'display']])
Z([1,true])
Z([[6],[[7],[3,'fullGiftInfo']],[3,'title']])
Z([3,'gift-content'])
Z([3,'fixedContent'])
Z([[6],[[7],[3,'fullGiftInfo']],[3,'desc']])
Z([a,[3,'height: '],[[2,'+'],[[7],[3,'scrollViewHeight']],[1,'rpx']]])
Z([[7],[3,'fullGiftProducts']])
Z([3,'product-item-box'])
Z([3,'12rpx'])
Z([3,'img-item'])
Z([[9],[[9],[[9],[[8],'w',[1,180]],[[8],'h',[1,180]]],[[8],'c',[1,1]]],[[8],'q',[1,80]]])
Z([[6],[[7],[3,'item']],[3,'skuImgUrl']])
Z([3,'product-info-wrap'])
Z([3,'content-top'])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[6],[[7],[3,'item']],[3,'skuName']])
Z([[6],[[7],[3,'item']],[3,'price']])
Z([[7],[3,'isInvalid']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_30=true;
var x=['./mtMall/components/integrationOrder/components/fullGiftPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_30_1()
var xCO=_mz(z,'popup',['bindclose',0,'display',1,'fixedContent',1,'title',2],[],e,s,gg)
var fEO=_mz(z,'view',['class',4,'slot',1],[],e,s,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,6,e,s,gg)){cFO.wxVkey=1
}
var hGO=_mz(z,'scroll-view',['scrollY',-1,'style',7],[],e,s,gg)
var oHO=_v()
_(hGO,oHO)
var cIO=function(lKO,oJO,aLO,gg){
var eNO=_n('view')
_rz(z,eNO,'class',9,lKO,oJO,gg)
var bOO=_mz(z,'thh-image',['borderRadius',10,'class',1,'clipping',2,'src',3],[],lKO,oJO,gg)
_(eNO,bOO)
var oPO=_n('view')
_rz(z,oPO,'class',14,lKO,oJO,gg)
var oRO=_n('view')
_rz(z,oRO,'class',15,lKO,oJO,gg)
var fSO=_v()
_(oRO,fSO)
if(_oz(z,16,lKO,oJO,gg)){fSO.wxVkey=1
}
else{fSO.wxVkey=2
var cTO=_v()
_(fSO,cTO)
if(_oz(z,17,lKO,oJO,gg)){cTO.wxVkey=1
}
cTO.wxXCkey=1
}
fSO.wxXCkey=1
_(oPO,oRO)
var xQO=_v()
_(oPO,xQO)
if(_oz(z,18,lKO,oJO,gg)){xQO.wxVkey=1
}
xQO.wxXCkey=1
_(eNO,oPO)
_(aLO,eNO)
return aLO
}
oHO.wxXCkey=4
_2z(z,8,cIO,e,s,gg,oHO,'item','index','')
_(fEO,hGO)
cFO.wxXCkey=1
_(xCO,fEO)
var oDO=_v()
_(xCO,oDO)
if(_oz(z,19,e,s,gg)){oDO.wxVkey=1
}
oDO.wxXCkey=1
_(r,xCO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/integrationOrder/components/fullGiftPopup/index.wxml'] = [$gwx96_XC_30, './mtMall/components/integrationOrder/components/fullGiftPopup/index.wxml'];else __wxAppCode__['mtMall/components/integrationOrder/components/fullGiftPopup/index.wxml'] = $gwx96_XC_30( './mtMall/components/integrationOrder/components/fullGiftPopup/index.wxml' );
	;__wxRoute = "mtMall/components/integrationOrder/components/fullGiftPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/integrationOrder/components/fullGiftPopup/index.js";define("mtMall/components/integrationOrder/components/fullGiftPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var l={1:250,2:600};Component({properties:{display:{type:Boolean,value:!1},fullGiftInfo:{type:Object,value:{},observer:"handleList"}},data:{scrollViewHeight:250,fullGiftProducts:[]},methods:{handleList:function(t){var i=(null==t?void 0:t.fullGiftProducts)||[],e=!1;if(i.length||(i=(null==t?void 0:t.invalidFullGiftProducts)||[],e=!0),i.length){var o,u=800;if((null==t||null===(o=t.fullGiftProducts)||void 0===o?void 0:o.length)<3){var n=t.fullGiftProducts.reduce((function(l){return l+1}),0);u=l[n]||800}this.setData({scrollViewHeight:u,fullGiftProducts:i,isInvalid:e})}},closePopup:function(){this.triggerEvent("closePopup",{isInvalid:this.data.isInvalid})}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/integrationOrder/components/fullGiftPopup/index.js'});require("mtMall/components/integrationOrder/components/fullGiftPopup/index.js");