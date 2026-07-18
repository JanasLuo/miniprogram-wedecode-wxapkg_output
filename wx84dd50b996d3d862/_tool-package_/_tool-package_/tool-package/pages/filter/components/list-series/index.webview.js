$gwx10_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_29 || [];
function gz$gwx10_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-series__item'])
Z([3,'display: flex;'])
Z([3,''])
Z(z[2])
Z([3,'list-series__image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'showSeriesImg']])
Z([3,'list-series__center'])
Z([3,'list-series__title'])
Z([a,[[6],[[7],[3,'item']],[3,'seriesName']],[3,' ']])
Z([3,'list-series__price'])
Z([a,z[9][2],[[6],[[7],[3,'item']],[3,'price']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'price']],[1,'暂无报价']])
Z([3,'万'])
Z([[2,'!'],[[7],[3,'hiddenNumber']]])
Z([3,'list-filtrate__text'])
Z([a,[3,'共有'],[[6],[[6],[[7],[3,'item']],[3,'specitems']],[3,'length']],[3,'款车型符合条件 ']])
Z([[2,'!'],[[7],[3,'hiddenIcon']]])
Z([3,'list-filtrate-icon'])
Z(z[5])
Z([[2,'?:'],[[7],[3,'iconPath']],[[7],[3,'iconPath']],[1,'https://z.autoimg.cn/miniprogram_service/wxapp/filters/new-car-type-icon.png']])
Z([[6],[[7],[3,'item']],[3,'isCanInquiry']])
Z([3,'inquiryTap'])
Z([3,'usedlist__btn'])
Z([[7],[3,'itemIndex']])
Z([[7],[3,'item']])
Z([3,'询底价'])
Z(z[22])
Z(z[24])
Z(z[25])
Z([3,'width: 120rpx;'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'condition']],[3,'orderid']],[1,40]],[[2,'!='],[[6],[[7],[3,'item']],[3,'clhSeriesSaleCount']],[1,0]]])
Z([3,'list-filtrate-bottom'])
Z([3,'list-filtrate-bottom-saleCount'])
Z([a,z[9][2],[[7],[3,'showMonth']],[3,'月销量：']])
Z([3,'font-weight: 400;'])
Z([a,[[6],[[7],[3,'item']],[3,'clhSeriesSaleCount']]])
Z([3,'list-filtrate-bottom-from'])
Z([3,' (源自乘联会) '])
Z([[2,'=='],[[6],[[7],[3,'condition']],[3,'orderid']],[1,1]])
Z(z[32])
Z(z[33])
Z([3,' 关注度：'])
Z(z[35])
Z([a,[[2,'?:'],[[2,'>='],[[6],[[7],[3,'item']],[3,'attNum']],[1,10000]],[[6],[[7],[3,'item']],[3,'showAttNum']],[[6],[[7],[3,'item']],[3,'attNum']]],[[2,'?:'],[[2,'>='],[[6],[[7],[3,'item']],[3,'attNum']],[1,10000]],[1,'万'],[1,'']]])
Z(z[37])
Z([[2,'=='],[[6],[[7],[3,'condition']],[3,'orderid']],[1,6]])
Z(z[32])
Z(z[33])
Z([3,' 油耗：'])
Z(z[35])
Z([a,[[6],[[6],[[6],[[7],[3,'item']],[3,'specitems']],[1,0]],[3,'officialOilWear']],[3,'L/100km']])
Z(z[37])
Z([3,' (源自官方数据) '])
Z([[2,'=='],[[6],[[7],[3,'condition']],[3,'orderid']],[1,5]])
Z(z[32])
Z(z[33])
Z([3,' 续航：'])
Z(z[35])
Z([a,[[6],[[6],[[6],[[7],[3,'item']],[3,'specitems']],[1,0]],[3,'endurancemileage']],[3,'km']])
Z(z[37])
Z([3,' (源自NEDC) '])
Z([[2,'=='],[[6],[[7],[3,'condition']],[3,'orderid']],[1,8]])
Z(z[32])
Z(z[33])
Z([3,' 充电：'])
Z(z[35])
Z([a,[3,'快充'],[[6],[[6],[[6],[[7],[3,'item']],[3,'specitems']],[1,0]],[3,'fastChargeTime']],[3,'小时']])
Z(z[37])
Z([3,' (源自配置表) '])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'condition']],[3,'orderid']],[1,7]],[[2,'!='],[[6],[[7],[3,'item']],[3,'maxPriceOff']],[1,0]]])
Z(z[32])
Z(z[33])
Z([3,' 下降：'])
Z(z[35])
Z([a,[[6],[[7],[3,'item']],[3,'showPriceOff']],z[13]])
Z(z[37])
Z([a,[3,' 最大降幅'],[[6],[[7],[3,'item']],[3,'maxPriceOffPercent']],[3,'% ']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_29=true;
var x=['./tool-package/pages/filter/components/list-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_29_1()
var x96=_n('view')
_rz(z,x96,'class',0,e,s,gg)
var fA7=_n('view')
_rz(z,fA7,'style',1,e,s,gg)
var cB7=_mz(z,'image',['binderror',2,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(fA7,cB7)
var hC7=_n('view')
_rz(z,hC7,'class',7,e,s,gg)
var cE7=_n('view')
_rz(z,cE7,'class',8,e,s,gg)
var oF7=_oz(z,9,e,s,gg)
_(cE7,oF7)
_(hC7,cE7)
var lG7=_n('view')
_rz(z,lG7,'class',10,e,s,gg)
var aH7=_oz(z,11,e,s,gg)
_(lG7,aH7)
var tI7=_n('text')
_rz(z,tI7,'hidden',12,e,s,gg)
var eJ7=_oz(z,13,e,s,gg)
_(tI7,eJ7)
_(lG7,tI7)
_(hC7,lG7)
var oD7=_v()
_(hC7,oD7)
if(_oz(z,14,e,s,gg)){oD7.wxVkey=1
var bK7=_n('view')
_rz(z,bK7,'class',15,e,s,gg)
var xM7=_oz(z,16,e,s,gg)
_(bK7,xM7)
var oL7=_v()
_(bK7,oL7)
if(_oz(z,17,e,s,gg)){oL7.wxVkey=1
var oN7=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(oL7,oN7)
}
oL7.wxXCkey=1
_(oD7,bK7)
}
oD7.wxXCkey=1
_(fA7,hC7)
_(x96,fA7)
var o06=_v()
_(x96,o06)
if(_oz(z,21,e,s,gg)){o06.wxVkey=1
var fO7=_mz(z,'view',['catchtap',22,'class',1,'data-index',2,'data-item',3],[],e,s,gg)
var cP7=_oz(z,26,e,s,gg)
_(fO7,cP7)
_(o06,fO7)
}
else{o06.wxVkey=2
var hQ7=_mz(z,'view',['catchtap',27,'data-index',1,'data-item',2,'style',3],[],e,s,gg)
_(o06,hQ7)
}
o06.wxXCkey=1
_(r,x96)
var o86=_v()
_(r,o86)
if(_oz(z,31,e,s,gg)){o86.wxVkey=1
var oR7=_n('view')
_rz(z,oR7,'class',32,e,s,gg)
var cS7=_n('view')
_rz(z,cS7,'class',33,e,s,gg)
var oT7=_oz(z,34,e,s,gg)
_(cS7,oT7)
var lU7=_n('text')
_rz(z,lU7,'style',35,e,s,gg)
var aV7=_oz(z,36,e,s,gg)
_(lU7,aV7)
_(cS7,lU7)
_(oR7,cS7)
var tW7=_n('view')
_rz(z,tW7,'class',37,e,s,gg)
var eX7=_oz(z,38,e,s,gg)
_(tW7,eX7)
_(oR7,tW7)
_(o86,oR7)
}
else if(_oz(z,39,e,s,gg)){o86.wxVkey=2
var bY7=_n('view')
_rz(z,bY7,'class',40,e,s,gg)
var oZ7=_n('view')
_rz(z,oZ7,'class',41,e,s,gg)
var x17=_oz(z,42,e,s,gg)
_(oZ7,x17)
var o27=_n('text')
_rz(z,o27,'style',43,e,s,gg)
var f37=_oz(z,44,e,s,gg)
_(o27,f37)
_(oZ7,o27)
_(bY7,oZ7)
var c47=_n('view')
_rz(z,c47,'class',45,e,s,gg)
_(bY7,c47)
_(o86,bY7)
}
else if(_oz(z,46,e,s,gg)){o86.wxVkey=3
var h57=_n('view')
_rz(z,h57,'class',47,e,s,gg)
var o67=_n('view')
_rz(z,o67,'class',48,e,s,gg)
var c77=_oz(z,49,e,s,gg)
_(o67,c77)
var o87=_n('text')
_rz(z,o87,'style',50,e,s,gg)
var l97=_oz(z,51,e,s,gg)
_(o87,l97)
_(o67,o87)
_(h57,o67)
var a07=_n('view')
_rz(z,a07,'class',52,e,s,gg)
var tA8=_oz(z,53,e,s,gg)
_(a07,tA8)
_(h57,a07)
_(o86,h57)
}
else if(_oz(z,54,e,s,gg)){o86.wxVkey=4
var eB8=_n('view')
_rz(z,eB8,'class',55,e,s,gg)
var bC8=_n('view')
_rz(z,bC8,'class',56,e,s,gg)
var oD8=_oz(z,57,e,s,gg)
_(bC8,oD8)
var xE8=_n('text')
_rz(z,xE8,'style',58,e,s,gg)
var oF8=_oz(z,59,e,s,gg)
_(xE8,oF8)
_(bC8,xE8)
_(eB8,bC8)
var fG8=_n('view')
_rz(z,fG8,'class',60,e,s,gg)
var cH8=_oz(z,61,e,s,gg)
_(fG8,cH8)
_(eB8,fG8)
_(o86,eB8)
}
else if(_oz(z,62,e,s,gg)){o86.wxVkey=5
var hI8=_n('view')
_rz(z,hI8,'class',63,e,s,gg)
var oJ8=_n('view')
_rz(z,oJ8,'class',64,e,s,gg)
var cK8=_oz(z,65,e,s,gg)
_(oJ8,cK8)
var oL8=_n('text')
_rz(z,oL8,'style',66,e,s,gg)
var lM8=_oz(z,67,e,s,gg)
_(oL8,lM8)
_(oJ8,oL8)
_(hI8,oJ8)
var aN8=_n('view')
_rz(z,aN8,'class',68,e,s,gg)
var tO8=_oz(z,69,e,s,gg)
_(aN8,tO8)
_(hI8,aN8)
_(o86,hI8)
}
else if(_oz(z,70,e,s,gg)){o86.wxVkey=6
var eP8=_n('view')
_rz(z,eP8,'class',71,e,s,gg)
var bQ8=_n('view')
_rz(z,bQ8,'class',72,e,s,gg)
var oR8=_oz(z,73,e,s,gg)
_(bQ8,oR8)
var xS8=_n('text')
_rz(z,xS8,'style',74,e,s,gg)
var oT8=_oz(z,75,e,s,gg)
_(xS8,oT8)
_(bQ8,xS8)
_(eP8,bQ8)
var fU8=_n('view')
_rz(z,fU8,'class',76,e,s,gg)
var cV8=_oz(z,77,e,s,gg)
_(fU8,cV8)
_(eP8,fU8)
_(o86,eP8)
}
o86.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/components/list-series/index.wxml'] = [$gwx10_XC_29, './tool-package/pages/filter/components/list-series/index.wxml'];else __wxAppCode__['tool-package/pages/filter/components/list-series/index.wxml'] = $gwx10_XC_29( './tool-package/pages/filter/components/list-series/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/filter/components/list-series/index.wxss'] = setCssToHead([".",[1],"list-filtrate-bottom{background-image:linear-gradient(270deg,#fff,#e6f3ff);box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,56],";-webkit-justify-content:space-between;justify-content:space-between;line-height:",[0,56],";margin-bottom:",[0,16],"}\n.",[1],"list-filtrate-bottom-saleCount{color:#111e36;font-family:PingFangSC-Medium;font-size:",[0,22],";font-weight:500;margin-left:",[0,20],"}\n.",[1],"list-filtrate-bottom-from{color:#bfc5d2;font-family:PingFangSC-Regular;font-size:",[0,22],";margin-right:",[0,24],"}\n.",[1],"list-series__item{-webkit-align-items:center;align-items:center;background-color:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;min-height:",[0,186],";padding:0 ",[0,24],"}\n.",[1],"list-series__image{border-radius:",[0,6],";height:",[0,136],";width:",[0,180],"}\n.",[1],"list-series__center{margin-left:",[0,32],";width:",[0,296],"}\n.",[1],"list-series__title{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,38],";padding-right:",[0,48],"}\n.",[1],"list-series__price{-webkit-align-items:center;align-items:center;color:#f60;display:-webkit-flex;display:flex;font-family:Avenir-Medium;font-size:",[0,30],";font-weight:400;line-height:",[0,40],";padding-top:",[0,12],";white-space:nowrap}\n.",[1],"list-series__price\x3ewx-text{font-family:PingFangSC-Medium;font-size:",[0,28],"}\n.",[1],"list-series__unit{color:#f9712c;font-size:",[0,28],";font-weight:700;height:",[0,38],";line-height:",[0,42],";margin-left:",[0,4],"}\n.",[1],"list-series__text{color:#999;font-size:",[0,24],";line-height:",[0,26],";padding-top:",[0,20],"}\n.",[1],"list-series__icon{height:",[0,24],";position:absolute;right:0;top:",[0,88],";width:",[0,24],"}\n.",[1],"list-series__type{color:#333;font-size:",[0,24],";line-height:",[0,26],";padding-top:",[0,20],"}\n.",[1],"list-filtrate-icon{height:",[0,20],";position:absolute;right:0;top:",[0,24],";width:",[0,20],"}\n.",[1],"list-filtrate__text{color:#828ca0;display:inline-block;font-size:",[0,24],";line-height:",[0,26],";padding-right:",[0,25],";padding-top:",[0,20],";position:relative}\n.",[1],"usedlist__btn{background-image:linear-gradient(90deg,#09f,#08f);border-radius:",[0,4],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,56],";line-height:",[0,56],";margin-top:",[0,4],";text-align:center;width:",[0,120],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tool-package/pages/filter/components/list-series/index.wxss:1:1203)",{path:"./tool-package/pages/filter/components/list-series/index.wxss"});
}