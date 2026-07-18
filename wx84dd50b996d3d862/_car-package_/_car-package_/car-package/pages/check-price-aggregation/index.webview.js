$gwx9_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_26 || [];
function gz$gwx9_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'查提车价'])
Z([3,'reloadData'])
Z([3,'page'])
Z([[7],[3,'pageNetworkAwait']])
Z([[7],[3,'pageNetworkFailed']])
Z([[2,'||'],[[7],[3,'pageNetworkAwait']],[[7],[3,'pageNetworkFailed']]])
Z([3,'note'])
Z([3,'当前车系暂无提车价，可查看其他车系'])
Z([3,'header'])
Z([3,'brand__list'])
Z([[7],[3,'brandList']])
Z([3,'index'])
Z([3,'brandTap'])
Z([3,'brand__item'])
Z([[7],[3,'item']])
Z([3,'brand__image'])
Z([[6],[[7],[3,'item']],[3,'logo']])
Z([3,'brand__title'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'tabs__box'])
Z([[7],[3,'currentTab']])
Z([3,'switchClick'])
Z([3,'#111E36'])
Z([[7],[3,'switchTabs']])
Z([1,false])
Z([[2,'==='],[[7],[3,'currentTab']],[1,'cut']])
Z([3,'transform:translate(-50%, -26%);'])
Z(z[3])
Z([3,'channel'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'series__list'])
Z([3,'page__bg'])
Z([[2,'==='],[[7],[3,'currentTab']],[1,'hot']])
Z([[7],[3,'hostSerieslist']])
Z(z[13])
Z([3,'series__item'])
Z(z[16])
Z(z[16])
Z([[2,'==='],[[6],[[7],[3,'hostSerieslist']],[3,'length']],[1,0]])
Z([3,'暂无降价优惠'])
Z(z[27])
Z([[6],[[7],[3,'cutSeriesList']],[3,'list']])
Z(z[13])
Z(z[38])
Z(z[16])
Z(z[16])
Z([[2,'==='],[[6],[[6],[[7],[3,'cutSeriesList']],[3,'list']],[3,'length']],[1,0]])
Z(z[42])
Z([3,'没有更多了'])
Z([[6],[[7],[3,'cutSeriesList']],[3,'pageEnd']])
Z([3,'appInquiry'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_26=true;
var x=['./car-package/pages/check-price-aggregation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_26_1()
var aD4=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,aD4)
var tE4=_mz(z,'pageLoading',['bind:reload',3,'data-page',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,tE4)
var bG4=_n('view')
_rz(z,bG4,'class',8,e,s,gg)
var oH4=_oz(z,9,e,s,gg)
_(bG4,oH4)
_(r,bG4)
var xI4=_n('view')
_rz(z,xI4,'class',10,e,s,gg)
var oJ4=_n('view')
_rz(z,oJ4,'class',11,e,s,gg)
var fK4=_v()
_(oJ4,fK4)
var cL4=function(oN4,hM4,cO4,gg){
var lQ4=_mz(z,'view',['bindtap',14,'class',1,'data-item',2],[],oN4,hM4,gg)
var aR4=_mz(z,'image',['class',17,'src',1],[],oN4,hM4,gg)
_(lQ4,aR4)
var tS4=_n('view')
_rz(z,tS4,'class',19,oN4,hM4,gg)
var eT4=_oz(z,20,oN4,hM4,gg)
_(tS4,eT4)
_(lQ4,tS4)
_(cO4,lQ4)
return cO4
}
fK4.wxXCkey=2
_2z(z,12,cL4,e,s,gg,fK4,'item','index','index')
_(xI4,oJ4)
_(r,xI4)
var bU4=_n('view')
_rz(z,bU4,'class',21,e,s,gg)
var oV4=_mz(z,'app-tab-list',['slide',-1,'activeTab',22,'bind:switch',1,'tabActiveTextColor',2,'tabs',3,'underline',4],[],e,s,gg)
_(bU4,oV4)
_(r,bU4)
var eF4=_v()
_(r,eF4)
if(_oz(z,27,e,s,gg)){eF4.wxVkey=1
var xW4=_mz(z,'pageLoading',['_style',28,'bind:reload',1,'data-page',2,'networkAwait',3,'networkFailed',4],[],e,s,gg)
_(eF4,xW4)
}
var oX4=_n('view')
_rz(z,oX4,'class',33,e,s,gg)
var h14=_n('view')
_rz(z,h14,'class',34,e,s,gg)
_(oX4,h14)
var fY4=_v()
_(oX4,fY4)
if(_oz(z,35,e,s,gg)){fY4.wxVkey=1
var c34=_v()
_(fY4,c34)
var o44=function(a64,l54,t74,gg){
var b94=_mz(z,'view',['class',38,'data-item',1],[],a64,l54,gg)
var o04=_n('series-card')
_rz(z,o04,'itemdata',40,a64,l54,gg)
_(b94,o04)
_(t74,b94)
return t74
}
c34.wxXCkey=4
_2z(z,36,o44,e,s,gg,c34,'item','index','index')
var o24=_v()
_(fY4,o24)
if(_oz(z,41,e,s,gg)){o24.wxVkey=1
var xA5=_n('page-nodata')
_rz(z,xA5,'text',42,e,s,gg)
_(o24,xA5)
}
o24.wxXCkey=1
o24.wxXCkey=3
}
var cZ4=_v()
_(oX4,cZ4)
if(_oz(z,43,e,s,gg)){cZ4.wxVkey=1
var fC5=_v()
_(cZ4,fC5)
var cD5=function(oF5,hE5,cG5,gg){
var lI5=_mz(z,'view',['class',46,'data-item',1],[],oF5,hE5,gg)
var aJ5=_n('series-card')
_rz(z,aJ5,'itemdata',48,oF5,hE5,gg)
_(lI5,aJ5)
_(cG5,lI5)
return cG5
}
fC5.wxXCkey=4
_2z(z,44,cD5,e,s,gg,fC5,'item','index','index')
var oB5=_v()
_(cZ4,oB5)
if(_oz(z,49,e,s,gg)){oB5.wxVkey=1
var tK5=_n('page-nodata')
_rz(z,tK5,'text',50,e,s,gg)
_(oB5,tK5)
}
else{oB5.wxVkey=2
var eL5=_mz(z,'app-load-more',['endText',51,'loadEnd',1],[],e,s,gg)
_(oB5,eL5)
}
oB5.wxXCkey=1
oB5.wxXCkey=3
oB5.wxXCkey=3
}
fY4.wxXCkey=1
fY4.wxXCkey=3
cZ4.wxXCkey=1
cZ4.wxXCkey=3
_(r,oX4)
eF4.wxXCkey=1
eF4.wxXCkey=3
var bM5=_n('app-inquiry')
_rz(z,bM5,'id',53,e,s,gg)
_(r,bM5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/check-price-aggregation/index.wxml'] = [$gwx9_XC_26, './car-package/pages/check-price-aggregation/index.wxml'];else __wxAppCode__['car-package/pages/check-price-aggregation/index.wxml'] = $gwx9_XC_26( './car-package/pages/check-price-aggregation/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['car-package/pages/check-price-aggregation/index.wxss'] = setCssToHead(["body{background:linear-gradient(180deg,#fff,#f8f9fc 2%)}\n.",[1],"note{padding-top:",[0,32],";text-align:center}\n.",[1],"header,.",[1],"note{background:#fff}\n.",[1],"brand__list{-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,48]," ",[0,62]," ",[0,32],"}\n.",[1],"brand__item,.",[1],"brand__list{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"brand__item{-webkit-flex-direction:column;flex-direction:column}\n.",[1],"brand__image{height:",[0,64],";width:",[0,64],"}\n.",[1],"brand__title{color:#111e36;font-family:PingFang SC;font-size:",[0,24],";margin-top:",[0,8],"}\n.",[1],"tabs__box{position:relative}\n.",[1],"page__bg{background:linear-gradient(180deg,#fff,#f8f9fc);height:",[0,64],";position:absolute;width:100%;z-index:1}\n.",[1],"series__list{background:#f8f9fc;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"series__item{background:#fff;border-radius:",[0,6],";margin:0 ",[0,32]," ",[0,16],";z-index:2}\n.",[1],"pageLoading{margin-top:",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./car-package/pages/check-price-aggregation/index.wxss:1:1)",{path:"./car-package/pages/check-price-aggregation/index.wxss"});
}