$gwx_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_68 || [];
function gz$gwx_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'==='],[[7],[3,'pageType']],[1,'initial']],[[7],[3,'mergeFail']]])
Z([3,'onReportPageTouch'])
Z([3,'wrap'])
Z([3,'title'])
Z([a,[[2,'?:'],[[7],[3,'mergeFail']],[1,'车辆合并失败'],[1,'合并车辆']]])
Z([[2,'!'],[[7],[3,'mergeFail']]])
Z([3,'info'])
Z([3,'您的车库中有信息相似的两台车，如果\n为同一辆车建议您将车辆合并'])
Z([[7],[3,'mergeFail']])
Z(z[6])
Z([3,'由于数据同步原因，本次车辆合并失败，\n您可以联系客户再次合并车辆'])
Z([3,'content-wrap'])
Z([3,'car-wrap'])
Z([a,[3,'bind-info '],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'carInfoFrom']],[3,'channel']],[1,'720000']],[1,'tai']]])
Z([a,[[12],[[6],[[7],[3,'helper']],[3,'formatBindTime']],[[5],[[6],[[7],[3,'carInfoFrom']],[3,'bindTime']]]],[3,'\n'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'carInfoFrom']],[3,'channel']],[1,'720000']],[1,'手动添加'],[1,'扫码添加']]])
Z([3,'car-logo'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'carInfoFrom']],[3,'v2CarLogoImg']])
Z([3,'service-info'])
Z([3,'car-brand'])
Z([a,[[2,'?:'],[[6],[[7],[3,'carInfoFrom']],[3,'v2BrandName']],[[2,'+'],[[6],[[7],[3,'carInfoFrom']],[3,'v2BrandName']],[[6],[[7],[3,'carInfoFrom']],[3,'v2SeriesName']]],[1,'车型待补充']]])
Z([[6],[[7],[3,'carInfoFrom']],[3,'plate']])
Z([3,'service-item'])
Z([a,[3,'·'],[[6],[[7],[3,'carInfoFrom']],[3,'plate']]])
Z([[12],[[6],[[7],[3,'helper']],[3,'getCarInfoKey']],[[5],[[7],[3,'carInfoFrom']]]])
Z(z[22])
Z([a,z[23][1],[[12],[[6],[[7],[3,'helper']],[3,'getCarInfoKey']],[[5],[[7],[3,'carInfoFrom']]]]])
Z([[12],[[6],[[7],[3,'helper']],[3,'includeService']],[[5],[[5],[[7],[3,'busiTypes']]],[1,8]]])
Z(z[22])
Z([3,'·途迹数据'])
Z([[12],[[6],[[7],[3,'helper']],[3,'includeService']],[[5],[[5],[[7],[3,'busiTypes']]],[1,3]]])
Z(z[22])
Z([3,'·油耗记录'])
Z([[12],[[6],[[7],[3,'helper']],[3,'includeService']],[[5],[[5],[[7],[3,'busiTypes']]],[1,4]]])
Z(z[22])
Z([3,'·保养记录'])
Z([[2,'||'],[[12],[[6],[[7],[3,'helper']],[3,'includeService']],[[5],[[5],[[7],[3,'busiTypes']]],[1,6]]],[[12],[[6],[[7],[3,'helper']],[3,'includeService']],[[5],[[5],[[7],[3,'busiTypes']]],[1,5]]]])
Z(z[22])
Z([3,'·已订阅提醒'])
Z(z[12])
Z([a,z[13][1],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'carInfoTo']],[3,'channel']],[1,'720000']],[1,'tai']]])
Z([a,[[12],[[6],[[7],[3,'helper']],[3,'formatBindTime']],[[5],[[6],[[7],[3,'carInfoTo']],[3,'bindTime']]]],z[14][2],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'carInfoTo']],[3,'channel']],[1,'720000']],[1,'手动添加'],[1,'扫码添加']]])
Z(z[15])
Z(z[16])
Z([[6],[[7],[3,'carInfoTo']],[3,'v2CarLogoImg']])
Z(z[18])
Z(z[19])
Z([a,[[2,'?:'],[[6],[[7],[3,'carInfoTo']],[3,'v2BrandName']],[[2,'+'],[[6],[[7],[3,'carInfoTo']],[3,'v2BrandName']],[[6],[[7],[3,'carInfoTo']],[3,'v2SeriesName']]],[1,'车型待补充']]])
Z(z[22])
Z([a,z[23][1],[[2,'||'],[[6],[[7],[3,'carInfoTo']],[3,'plate']],[1,'车牌未完善']]])
Z(z[5])
Z([3,'btn-wrap'])
Z([3,'doMerge'])
Z([3,'merge-btn'])
Z([3,'btn-hover'])
Z([3,'合并'])
Z([3,'handleFinish'])
Z([3,'cancel-btn'])
Z(z[54])
Z([3,'暂不合并'])
Z(z[8])
Z(z[51])
Z([3,'goHome'])
Z(z[53])
Z(z[54])
Z([3,'好的'])
Z([[2,'==='],[[7],[3,'pageType']],[1,'in-merge']])
Z(z[2])
Z(z[3])
Z([a,[[2,'?:'],[[7],[3,'mergeSuccess']],[1,'合并车辆成功'],[1,'车辆合并中']]])
Z(z[6])
Z([a,[[2,'?:'],[[7],[3,'mergeSuccess']],[1,'旧车辆数据已合并到新车中'],[1,'请稍后…']]])
Z(z[11])
Z([3,'single-car-wrap'])
Z([a,z[13][1],z[13][2]])
Z([a,z[14][1],z[14][2],z[14][3]])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([a,z[20][1]])
Z(z[21])
Z([a,[3,'service-item '],[[2,'&&'],[[2,'&&'],[[7],[3,'mergeSuccess']],[[12],[[6],[[7],[3,'helper']],[3,'serviceSuccess']],[[5],[[5],[[7],[3,'mergeInfo']]],[1,1]]]],[1,'success']]])
Z([a,z[23][1],z[23][2]])
Z(z[24])
Z([a,z[83][1],z[83][2]])
Z([a,z[23][1],z[26][2]])
Z(z[27])
Z([a,z[83][1],[[2,'&&'],[[12],[[6],[[7],[3,'helper']],[3,'serviceSuccess']],[[5],[[5],[[7],[3,'mergeInfo']]],[1,8]]],[1,'success']]])
Z(z[29])
Z(z[30])
Z([a,z[83][1],[[2,'&&'],[[12],[[6],[[7],[3,'helper']],[3,'serviceSuccess']],[[5],[[5],[[7],[3,'mergeInfo']]],[1,3]]],[1,'success']]])
Z(z[32])
Z(z[33])
Z([a,z[83][1],[[2,'&&'],[[12],[[6],[[7],[3,'helper']],[3,'serviceSuccess']],[[5],[[5],[[7],[3,'mergeInfo']]],[1,4]]],[1,'success']]])
Z(z[35])
Z(z[36])
Z([a,z[83][1],[[2,'&&'],[[2,'||'],[[12],[[6],[[7],[3,'helper']],[3,'serviceSuccess']],[[5],[[5],[[7],[3,'mergeInfo']]],[1,6]]],[[12],[[6],[[7],[3,'helper']],[3,'serviceSuccess']],[[5],[[5],[[7],[3,'mergeInfo']]],[1,5]]]],[1,'success']]])
Z(z[38])
Z([[7],[3,'mergeSuccess']])
Z(z[51])
Z(z[56])
Z(z[53])
Z(z[54])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_68=true;
var x=['./modules/car/pages/merge/merge.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_68_1()
var c1AD=_v()
_(r,c1AD)
if(_oz(z,0,e,s,gg)){c1AD.wxVkey=1
var o2AD=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var b7AD=_n('view')
_rz(z,b7AD,'class',3,e,s,gg)
var o8AD=_oz(z,4,e,s,gg)
_(b7AD,o8AD)
_(o2AD,b7AD)
var l3AD=_v()
_(o2AD,l3AD)
if(_oz(z,5,e,s,gg)){l3AD.wxVkey=1
var x9AD=_n('view')
_rz(z,x9AD,'class',6,e,s,gg)
var o0AD=_oz(z,7,e,s,gg)
_(x9AD,o0AD)
_(l3AD,x9AD)
}
var a4AD=_v()
_(o2AD,a4AD)
if(_oz(z,8,e,s,gg)){a4AD.wxVkey=1
var fABD=_n('view')
_rz(z,fABD,'class',9,e,s,gg)
var cBBD=_oz(z,10,e,s,gg)
_(fABD,cBBD)
_(a4AD,fABD)
}
var hCBD=_n('view')
_rz(z,hCBD,'class',11,e,s,gg)
var oDBD=_n('view')
_rz(z,oDBD,'class',12,e,s,gg)
var cEBD=_n('view')
_rz(z,cEBD,'class',13,e,s,gg)
var oFBD=_oz(z,14,e,s,gg)
_(cEBD,oFBD)
_(oDBD,cEBD)
var lGBD=_mz(z,'image',['class',15,'mode',1,'src',2],[],e,s,gg)
_(oDBD,lGBD)
var aHBD=_n('view')
_rz(z,aHBD,'class',18,e,s,gg)
var fOBD=_n('view')
_rz(z,fOBD,'class',19,e,s,gg)
var cPBD=_oz(z,20,e,s,gg)
_(fOBD,cPBD)
_(aHBD,fOBD)
var tIBD=_v()
_(aHBD,tIBD)
if(_oz(z,21,e,s,gg)){tIBD.wxVkey=1
var hQBD=_n('view')
_rz(z,hQBD,'class',22,e,s,gg)
var oRBD=_oz(z,23,e,s,gg)
_(hQBD,oRBD)
_(tIBD,hQBD)
}
var eJBD=_v()
_(aHBD,eJBD)
if(_oz(z,24,e,s,gg)){eJBD.wxVkey=1
var cSBD=_n('view')
_rz(z,cSBD,'class',25,e,s,gg)
var oTBD=_oz(z,26,e,s,gg)
_(cSBD,oTBD)
_(eJBD,cSBD)
}
var bKBD=_v()
_(aHBD,bKBD)
if(_oz(z,27,e,s,gg)){bKBD.wxVkey=1
var lUBD=_n('view')
_rz(z,lUBD,'class',28,e,s,gg)
var aVBD=_oz(z,29,e,s,gg)
_(lUBD,aVBD)
_(bKBD,lUBD)
}
var oLBD=_v()
_(aHBD,oLBD)
if(_oz(z,30,e,s,gg)){oLBD.wxVkey=1
var tWBD=_n('view')
_rz(z,tWBD,'class',31,e,s,gg)
var eXBD=_oz(z,32,e,s,gg)
_(tWBD,eXBD)
_(oLBD,tWBD)
}
var xMBD=_v()
_(aHBD,xMBD)
if(_oz(z,33,e,s,gg)){xMBD.wxVkey=1
var bYBD=_n('view')
_rz(z,bYBD,'class',34,e,s,gg)
var oZBD=_oz(z,35,e,s,gg)
_(bYBD,oZBD)
_(xMBD,bYBD)
}
var oNBD=_v()
_(aHBD,oNBD)
if(_oz(z,36,e,s,gg)){oNBD.wxVkey=1
var x1BD=_n('view')
_rz(z,x1BD,'class',37,e,s,gg)
var o2BD=_oz(z,38,e,s,gg)
_(x1BD,o2BD)
_(oNBD,x1BD)
}
tIBD.wxXCkey=1
eJBD.wxXCkey=1
bKBD.wxXCkey=1
oLBD.wxXCkey=1
xMBD.wxXCkey=1
oNBD.wxXCkey=1
_(oDBD,aHBD)
_(hCBD,oDBD)
var f3BD=_n('view')
_rz(z,f3BD,'class',39,e,s,gg)
var c4BD=_n('view')
_rz(z,c4BD,'class',40,e,s,gg)
var h5BD=_oz(z,41,e,s,gg)
_(c4BD,h5BD)
_(f3BD,c4BD)
var o6BD=_mz(z,'image',['class',42,'mode',1,'src',2],[],e,s,gg)
_(f3BD,o6BD)
var c7BD=_n('view')
_rz(z,c7BD,'class',45,e,s,gg)
var o8BD=_n('view')
_rz(z,o8BD,'class',46,e,s,gg)
var l9BD=_oz(z,47,e,s,gg)
_(o8BD,l9BD)
_(c7BD,o8BD)
var a0BD=_n('view')
_rz(z,a0BD,'class',48,e,s,gg)
var tACD=_oz(z,49,e,s,gg)
_(a0BD,tACD)
_(c7BD,a0BD)
_(f3BD,c7BD)
_(hCBD,f3BD)
_(o2AD,hCBD)
var t5AD=_v()
_(o2AD,t5AD)
if(_oz(z,50,e,s,gg)){t5AD.wxVkey=1
var eBCD=_n('view')
_rz(z,eBCD,'class',51,e,s,gg)
var bCCD=_mz(z,'view',['catchtap',52,'class',1,'hoverClass',2],[],e,s,gg)
var oDCD=_oz(z,55,e,s,gg)
_(bCCD,oDCD)
_(eBCD,bCCD)
var xECD=_mz(z,'view',['catchtap',56,'class',1,'hoverClass',2],[],e,s,gg)
var oFCD=_oz(z,59,e,s,gg)
_(xECD,oFCD)
_(eBCD,xECD)
_(t5AD,eBCD)
}
var e6AD=_v()
_(o2AD,e6AD)
if(_oz(z,60,e,s,gg)){e6AD.wxVkey=1
var fGCD=_n('view')
_rz(z,fGCD,'class',61,e,s,gg)
var cHCD=_mz(z,'view',['catchtap',62,'class',1,'hoverClass',2],[],e,s,gg)
var hICD=_oz(z,65,e,s,gg)
_(cHCD,hICD)
_(fGCD,cHCD)
_(e6AD,fGCD)
}
l3AD.wxXCkey=1
a4AD.wxXCkey=1
t5AD.wxXCkey=1
e6AD.wxXCkey=1
_(c1AD,o2AD)
}
else if(_oz(z,66,e,s,gg)){c1AD.wxVkey=2
var oJCD=_n('view')
_rz(z,oJCD,'class',67,e,s,gg)
var oLCD=_n('view')
_rz(z,oLCD,'class',68,e,s,gg)
var lMCD=_oz(z,69,e,s,gg)
_(oLCD,lMCD)
_(oJCD,oLCD)
var aNCD=_n('view')
_rz(z,aNCD,'class',70,e,s,gg)
var tOCD=_oz(z,71,e,s,gg)
_(aNCD,tOCD)
_(oJCD,aNCD)
var ePCD=_n('view')
_rz(z,ePCD,'class',72,e,s,gg)
var bQCD=_n('view')
_rz(z,bQCD,'class',73,e,s,gg)
var oRCD=_n('view')
_rz(z,oRCD,'class',74,e,s,gg)
var xSCD=_oz(z,75,e,s,gg)
_(oRCD,xSCD)
_(bQCD,oRCD)
var oTCD=_mz(z,'image',['class',76,'mode',1,'src',2],[],e,s,gg)
_(bQCD,oTCD)
var fUCD=_n('view')
_rz(z,fUCD,'class',79,e,s,gg)
var a2CD=_n('view')
_rz(z,a2CD,'class',80,e,s,gg)
var t3CD=_oz(z,81,e,s,gg)
_(a2CD,t3CD)
_(fUCD,a2CD)
var cVCD=_v()
_(fUCD,cVCD)
if(_oz(z,82,e,s,gg)){cVCD.wxVkey=1
var e4CD=_n('view')
_rz(z,e4CD,'class',83,e,s,gg)
var b5CD=_oz(z,84,e,s,gg)
_(e4CD,b5CD)
_(cVCD,e4CD)
}
var hWCD=_v()
_(fUCD,hWCD)
if(_oz(z,85,e,s,gg)){hWCD.wxVkey=1
var o6CD=_n('view')
_rz(z,o6CD,'class',86,e,s,gg)
var x7CD=_oz(z,87,e,s,gg)
_(o6CD,x7CD)
_(hWCD,o6CD)
}
var oXCD=_v()
_(fUCD,oXCD)
if(_oz(z,88,e,s,gg)){oXCD.wxVkey=1
var o8CD=_n('view')
_rz(z,o8CD,'class',89,e,s,gg)
var f9CD=_oz(z,90,e,s,gg)
_(o8CD,f9CD)
_(oXCD,o8CD)
}
var cYCD=_v()
_(fUCD,cYCD)
if(_oz(z,91,e,s,gg)){cYCD.wxVkey=1
var c0CD=_n('view')
_rz(z,c0CD,'class',92,e,s,gg)
var hADD=_oz(z,93,e,s,gg)
_(c0CD,hADD)
_(cYCD,c0CD)
}
var oZCD=_v()
_(fUCD,oZCD)
if(_oz(z,94,e,s,gg)){oZCD.wxVkey=1
var oBDD=_n('view')
_rz(z,oBDD,'class',95,e,s,gg)
var cCDD=_oz(z,96,e,s,gg)
_(oBDD,cCDD)
_(oZCD,oBDD)
}
var l1CD=_v()
_(fUCD,l1CD)
if(_oz(z,97,e,s,gg)){l1CD.wxVkey=1
var oDDD=_n('view')
_rz(z,oDDD,'class',98,e,s,gg)
var lEDD=_oz(z,99,e,s,gg)
_(oDDD,lEDD)
_(l1CD,oDDD)
}
cVCD.wxXCkey=1
hWCD.wxXCkey=1
oXCD.wxXCkey=1
cYCD.wxXCkey=1
oZCD.wxXCkey=1
l1CD.wxXCkey=1
_(bQCD,fUCD)
_(ePCD,bQCD)
_(oJCD,ePCD)
var cKCD=_v()
_(oJCD,cKCD)
if(_oz(z,100,e,s,gg)){cKCD.wxVkey=1
var aFDD=_n('view')
_rz(z,aFDD,'class',101,e,s,gg)
var tGDD=_mz(z,'view',['catchtap',102,'class',1,'hoverClass',2],[],e,s,gg)
var eHDD=_oz(z,105,e,s,gg)
_(tGDD,eHDD)
_(aFDD,tGDD)
_(cKCD,aFDD)
}
cKCD.wxXCkey=1
_(c1AD,oJCD)
}
c1AD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/merge/merge.wxml'] = [$gwx_XC_68, './modules/car/pages/merge/merge.wxml'];else __wxAppCode__['modules/car/pages/merge/merge.wxml'] = $gwx_XC_68( './modules/car/pages/merge/merge.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/car/pages/merge/merge.wxss'] = setCssToHead([".",[1],"wrap,body{background:#fff}\n.",[1],"wrap{padding:",[0,110]," 0 ",[0,300],";position:relative}\n.",[1],"title{font-size:",[0,40],";font-weight:700;margin-top:",[0,84],"}\n.",[1],"info,.",[1],"title{color:#333;text-align:center}\n.",[1],"info{font-size:",[0,32],";margin-top:",[0,20],";white-space:pre-wrap}\n.",[1],"content-wrap{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,100],"}\n.",[1],"car-wrap,.",[1],"single-car-wrap{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:0 0 50%;flex:0 0 50%;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"content-wrap .",[1],"car-wrap:first-of-type::after{background:#f3f3f3;bottom:0;content:\x22\x22;position:absolute;right:0;top:",[0,126],";width:",[0,2],"}\n.",[1],"bind-info{background:#fff9ee;border-radius:",[0,10],";color:#d48400;display:inline-block;font-size:",[0,24],";padding:",[0,10]," ",[0,20],";text-align:center;white-space:pre-wrap}\n.",[1],"bind-info.",[1],"tai{background:#eff6ff;color:#4a81e4}\n.",[1],"car-logo{height:",[0,190],";width:",[0,264],"}\n.",[1],"car-brand{color:#333;font-size:",[0,32],";margin-bottom:",[0,46],";max-width:",[0,250],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"service-item{color:#666;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";margin-bottom:",[0,10],";position:relative}\n.",[1],"success::before{background:url(https://static.img.tai.qq.com/mp/car/success-icon.png);background-repeat:no-repeat;background-size:contain;content:\x22\x22;height:",[0,32],";left:",[0,-34],";position:absolute;top:calc(50% - ",[0,16],");width:",[0,32],"}\n.",[1],"bottom-fix{height:",[0,300],"}\n.",[1],"btn-wrap{background:#fff;bottom:0;left:0;padding-bottom:",[0,20],";position:fixed;right:0}\n.",[1],"merge-btn{background:#4880e4;border-radius:",[0,48],";color:#fff;margin:0 ",[0,40],"}\n.",[1],"cancel-btn,.",[1],"merge-btn{font-size:",[0,36],";height:",[0,96],";line-height:",[0,96],";text-align:center}\n.",[1],"cancel-btn{color:#4880e4;margin:",[0,10]," ",[0,40]," 0}\n.",[1],"btn-hover{opacity:.75}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/car/pages/merge/merge.wxss:1:7)",{path:"./modules/car/pages/merge/merge.wxss"});
}