$gwx56_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_107 || [];
function gz$gwx56_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-container'])
Z([a,[3,'padding-right:'],[[2,'?:'],[[7],[3,'isOne']],[1,8],[1,0]],[3,'rpx']])
Z([[7],[3,'latelyBoughtProduct']])
Z([[7],[3,'index']])
Z([[2,'<='],[[7],[3,'index']],[1,1]])
Z([3,'product-box'])
Z([a,z[1][1],[[2,'?:'],[[7],[3,'isOne']],[1,32],[1,24]],z[1][3]])
Z([3,'onTapProduct'])
Z([a,[3,'img-area observer'],z[3]])
Z([[6],[[7],[3,'item']],[3,'price']])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'origin_price']])
Z([[6],[[7],[3,'item']],[3,'poi_id_str']])
Z([[6],[[7],[3,'item']],[3,'poi_id']])
Z([1,2])
Z([[6],[[7],[3,'item']],[3,'scheme']])
Z([[6],[[7],[3,'item']],[3,'spu_id']])
Z([[6],[[7],[3,'item']],[3,'bought_times_desc']])
Z([3,'gray-background'])
Z([3,'product-image'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'picture']],[1,'https://p0.meituan.net/waimaiwxapp/0c6288462af86b23ea4066a051b3677e3102.png']])
Z(z[17])
Z([3,'bought-times'])
Z([3,'bought-times-background'])
Z([a,[[6],[[7],[3,'item']],[3,'bought_times_desc']]])
Z([3,'price-area'])
Z([[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'origin_price']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'moneyDecoder']],[[5],[[6],[[7],[3,'item']],[3,'price']]]])
Z([3,'f24'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_107=true;
var x=['./shangou/pages/index/components/lately-bought/bought-product/bought-product.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_107_1()
var f9DC=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var c0DC=_v()
_(f9DC,c0DC)
var hAEC=function(cCEC,oBEC,oDEC,gg){
var aFEC=_v()
_(oDEC,aFEC)
if(_oz(z,4,cCEC,oBEC,gg)){aFEC.wxVkey=1
var tGEC=_mz(z,'view',['class',5,'style',1],[],cCEC,oBEC,gg)
var eHEC=_mz(z,'view',['catchtap',7,'class',1,'data-currentprice',2,'data-index',3,'data-origprice',4,'data-poi-id-str',5,'data-poiid',6,'data-position',7,'data-scheme',8,'data-spuid',9,'data-times',10],[],cCEC,oBEC,gg)
var oJEC=_n('view')
_rz(z,oJEC,'class',18,cCEC,oBEC,gg)
_(eHEC,oJEC)
var xKEC=_mz(z,'image',['class',19,'src',1],[],cCEC,oBEC,gg)
_(eHEC,xKEC)
var bIEC=_v()
_(eHEC,bIEC)
if(_oz(z,21,cCEC,oBEC,gg)){bIEC.wxVkey=1
var oLEC=_n('view')
_rz(z,oLEC,'class',22,cCEC,oBEC,gg)
var fMEC=_n('text')
_rz(z,fMEC,'class',23,cCEC,oBEC,gg)
var cNEC=_oz(z,24,cCEC,oBEC,gg)
_(fMEC,cNEC)
_(oLEC,fMEC)
_(bIEC,oLEC)
}
bIEC.wxXCkey=1
_(tGEC,eHEC)
var hOEC=_mz(z,'flash-price',['class',25,'originPrice',1,'price',2,'size',3],[],cCEC,oBEC,gg)
_(tGEC,hOEC)
_(aFEC,tGEC)
}
aFEC.wxXCkey=1
aFEC.wxXCkey=3
return oDEC
}
c0DC.wxXCkey=4
_2z(z,2,hAEC,e,s,gg,c0DC,'item','index','{{index}}')
_(r,f9DC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_107";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/pages/index/components/lately-bought/bought-product/bought-product.wxml'] = [$gwx56_XC_107, './shangou/pages/index/components/lately-bought/bought-product/bought-product.wxml'];else __wxAppCode__['shangou/pages/index/components/lately-bought/bought-product/bought-product.wxml'] = $gwx56_XC_107( './shangou/pages/index/components/lately-bought/bought-product/bought-product.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shangou/pages/index/components/lately-bought/bought-product/bought-product.wxss'] = setCssToHead([".",[1],"product-container{display:flex}\n.",[1],"img-area{height:",[0,126],";position:relative}\n.",[1],"product-image{display:block}\n.",[1],"gray-background,.",[1],"product-image{border-radius:",[0,12],";height:",[0,112],";width:",[0,150],"}\n.",[1],"gray-background{background:rgba(51,49,45,.03);position:absolute}\n.",[1],"bought-times{bottom:",[0,7],";color:#222426;font-size:",[0,20],";line-height:",[0,22],";position:absolute;text-align:center;width:100%}\n.",[1],"bought-times-background{background-image:linear-gradient(45deg,#ffc34d,#ffe14d);border-radius:",[0,8],";padding:",[0,3]," ",[0,8],"}\n.",[1],"product-box{align-items:center;display:flex;flex-direction:column}\n.",[1],"price-area{display:inline-block;margin-top:",[0,4],";width:fit-content}\n.",[1],"current-price{color:#ff6363;font-size:",[0,24],";line-height:",[0,30],";margin-right:",[0,8],"}\n.",[1],"previous-price{color:#c9c5c2;font-size:",[0,20],";line-height:",[0,24],";text-decoration:line-through}\n",],undefined,{path:"./shangou/pages/index/components/lately-bought/bought-product/bought-product.wxss"});
}