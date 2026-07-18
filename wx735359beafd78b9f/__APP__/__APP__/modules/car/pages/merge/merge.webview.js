$gwx_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_69 || [];
function gz$gwx_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_69=true;
var x=['./modules/car/pages/merge/merge.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_69_1()
var bIDD=_v()
_(r,bIDD)
if(_oz(z,0,e,s,gg)){bIDD.wxVkey=1
var oJDD=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var hODD=_n('view')
_rz(z,hODD,'class',3,e,s,gg)
var oPDD=_oz(z,4,e,s,gg)
_(hODD,oPDD)
_(oJDD,hODD)
var xKDD=_v()
_(oJDD,xKDD)
if(_oz(z,5,e,s,gg)){xKDD.wxVkey=1
var cQDD=_n('view')
_rz(z,cQDD,'class',6,e,s,gg)
var oRDD=_oz(z,7,e,s,gg)
_(cQDD,oRDD)
_(xKDD,cQDD)
}
var oLDD=_v()
_(oJDD,oLDD)
if(_oz(z,8,e,s,gg)){oLDD.wxVkey=1
var lSDD=_n('view')
_rz(z,lSDD,'class',9,e,s,gg)
var aTDD=_oz(z,10,e,s,gg)
_(lSDD,aTDD)
_(oLDD,lSDD)
}
var tUDD=_n('view')
_rz(z,tUDD,'class',11,e,s,gg)
var eVDD=_n('view')
_rz(z,eVDD,'class',12,e,s,gg)
var bWDD=_n('view')
_rz(z,bWDD,'class',13,e,s,gg)
var oXDD=_oz(z,14,e,s,gg)
_(bWDD,oXDD)
_(eVDD,bWDD)
var xYDD=_mz(z,'image',['class',15,'mode',1,'src',2],[],e,s,gg)
_(eVDD,xYDD)
var oZDD=_n('view')
_rz(z,oZDD,'class',18,e,s,gg)
var l7DD=_n('view')
_rz(z,l7DD,'class',19,e,s,gg)
var a8DD=_oz(z,20,e,s,gg)
_(l7DD,a8DD)
_(oZDD,l7DD)
var f1DD=_v()
_(oZDD,f1DD)
if(_oz(z,21,e,s,gg)){f1DD.wxVkey=1
var t9DD=_n('view')
_rz(z,t9DD,'class',22,e,s,gg)
var e0DD=_oz(z,23,e,s,gg)
_(t9DD,e0DD)
_(f1DD,t9DD)
}
var c2DD=_v()
_(oZDD,c2DD)
if(_oz(z,24,e,s,gg)){c2DD.wxVkey=1
var bAED=_n('view')
_rz(z,bAED,'class',25,e,s,gg)
var oBED=_oz(z,26,e,s,gg)
_(bAED,oBED)
_(c2DD,bAED)
}
var h3DD=_v()
_(oZDD,h3DD)
if(_oz(z,27,e,s,gg)){h3DD.wxVkey=1
var xCED=_n('view')
_rz(z,xCED,'class',28,e,s,gg)
var oDED=_oz(z,29,e,s,gg)
_(xCED,oDED)
_(h3DD,xCED)
}
var o4DD=_v()
_(oZDD,o4DD)
if(_oz(z,30,e,s,gg)){o4DD.wxVkey=1
var fEED=_n('view')
_rz(z,fEED,'class',31,e,s,gg)
var cFED=_oz(z,32,e,s,gg)
_(fEED,cFED)
_(o4DD,fEED)
}
var c5DD=_v()
_(oZDD,c5DD)
if(_oz(z,33,e,s,gg)){c5DD.wxVkey=1
var hGED=_n('view')
_rz(z,hGED,'class',34,e,s,gg)
var oHED=_oz(z,35,e,s,gg)
_(hGED,oHED)
_(c5DD,hGED)
}
var o6DD=_v()
_(oZDD,o6DD)
if(_oz(z,36,e,s,gg)){o6DD.wxVkey=1
var cIED=_n('view')
_rz(z,cIED,'class',37,e,s,gg)
var oJED=_oz(z,38,e,s,gg)
_(cIED,oJED)
_(o6DD,cIED)
}
f1DD.wxXCkey=1
c2DD.wxXCkey=1
h3DD.wxXCkey=1
o4DD.wxXCkey=1
c5DD.wxXCkey=1
o6DD.wxXCkey=1
_(eVDD,oZDD)
_(tUDD,eVDD)
var lKED=_n('view')
_rz(z,lKED,'class',39,e,s,gg)
var aLED=_n('view')
_rz(z,aLED,'class',40,e,s,gg)
var tMED=_oz(z,41,e,s,gg)
_(aLED,tMED)
_(lKED,aLED)
var eNED=_mz(z,'image',['class',42,'mode',1,'src',2],[],e,s,gg)
_(lKED,eNED)
var bOED=_n('view')
_rz(z,bOED,'class',45,e,s,gg)
var oPED=_n('view')
_rz(z,oPED,'class',46,e,s,gg)
var xQED=_oz(z,47,e,s,gg)
_(oPED,xQED)
_(bOED,oPED)
var oRED=_n('view')
_rz(z,oRED,'class',48,e,s,gg)
var fSED=_oz(z,49,e,s,gg)
_(oRED,fSED)
_(bOED,oRED)
_(lKED,bOED)
_(tUDD,lKED)
_(oJDD,tUDD)
var fMDD=_v()
_(oJDD,fMDD)
if(_oz(z,50,e,s,gg)){fMDD.wxVkey=1
var cTED=_n('view')
_rz(z,cTED,'class',51,e,s,gg)
var hUED=_mz(z,'view',['catchtap',52,'class',1,'hoverClass',2],[],e,s,gg)
var oVED=_oz(z,55,e,s,gg)
_(hUED,oVED)
_(cTED,hUED)
var cWED=_mz(z,'view',['catchtap',56,'class',1,'hoverClass',2],[],e,s,gg)
var oXED=_oz(z,59,e,s,gg)
_(cWED,oXED)
_(cTED,cWED)
_(fMDD,cTED)
}
var cNDD=_v()
_(oJDD,cNDD)
if(_oz(z,60,e,s,gg)){cNDD.wxVkey=1
var lYED=_n('view')
_rz(z,lYED,'class',61,e,s,gg)
var aZED=_mz(z,'view',['catchtap',62,'class',1,'hoverClass',2],[],e,s,gg)
var t1ED=_oz(z,65,e,s,gg)
_(aZED,t1ED)
_(lYED,aZED)
_(cNDD,lYED)
}
xKDD.wxXCkey=1
oLDD.wxXCkey=1
fMDD.wxXCkey=1
cNDD.wxXCkey=1
_(bIDD,oJDD)
}
else if(_oz(z,66,e,s,gg)){bIDD.wxVkey=2
var e2ED=_n('view')
_rz(z,e2ED,'class',67,e,s,gg)
var o4ED=_n('view')
_rz(z,o4ED,'class',68,e,s,gg)
var x5ED=_oz(z,69,e,s,gg)
_(o4ED,x5ED)
_(e2ED,o4ED)
var o6ED=_n('view')
_rz(z,o6ED,'class',70,e,s,gg)
var f7ED=_oz(z,71,e,s,gg)
_(o6ED,f7ED)
_(e2ED,o6ED)
var c8ED=_n('view')
_rz(z,c8ED,'class',72,e,s,gg)
var h9ED=_n('view')
_rz(z,h9ED,'class',73,e,s,gg)
var o0ED=_n('view')
_rz(z,o0ED,'class',74,e,s,gg)
var cAFD=_oz(z,75,e,s,gg)
_(o0ED,cAFD)
_(h9ED,o0ED)
var oBFD=_mz(z,'image',['class',76,'mode',1,'src',2],[],e,s,gg)
_(h9ED,oBFD)
var lCFD=_n('view')
_rz(z,lCFD,'class',79,e,s,gg)
var oJFD=_n('view')
_rz(z,oJFD,'class',80,e,s,gg)
var fKFD=_oz(z,81,e,s,gg)
_(oJFD,fKFD)
_(lCFD,oJFD)
var aDFD=_v()
_(lCFD,aDFD)
if(_oz(z,82,e,s,gg)){aDFD.wxVkey=1
var cLFD=_n('view')
_rz(z,cLFD,'class',83,e,s,gg)
var hMFD=_oz(z,84,e,s,gg)
_(cLFD,hMFD)
_(aDFD,cLFD)
}
var tEFD=_v()
_(lCFD,tEFD)
if(_oz(z,85,e,s,gg)){tEFD.wxVkey=1
var oNFD=_n('view')
_rz(z,oNFD,'class',86,e,s,gg)
var cOFD=_oz(z,87,e,s,gg)
_(oNFD,cOFD)
_(tEFD,oNFD)
}
var eFFD=_v()
_(lCFD,eFFD)
if(_oz(z,88,e,s,gg)){eFFD.wxVkey=1
var oPFD=_n('view')
_rz(z,oPFD,'class',89,e,s,gg)
var lQFD=_oz(z,90,e,s,gg)
_(oPFD,lQFD)
_(eFFD,oPFD)
}
var bGFD=_v()
_(lCFD,bGFD)
if(_oz(z,91,e,s,gg)){bGFD.wxVkey=1
var aRFD=_n('view')
_rz(z,aRFD,'class',92,e,s,gg)
var tSFD=_oz(z,93,e,s,gg)
_(aRFD,tSFD)
_(bGFD,aRFD)
}
var oHFD=_v()
_(lCFD,oHFD)
if(_oz(z,94,e,s,gg)){oHFD.wxVkey=1
var eTFD=_n('view')
_rz(z,eTFD,'class',95,e,s,gg)
var bUFD=_oz(z,96,e,s,gg)
_(eTFD,bUFD)
_(oHFD,eTFD)
}
var xIFD=_v()
_(lCFD,xIFD)
if(_oz(z,97,e,s,gg)){xIFD.wxVkey=1
var oVFD=_n('view')
_rz(z,oVFD,'class',98,e,s,gg)
var xWFD=_oz(z,99,e,s,gg)
_(oVFD,xWFD)
_(xIFD,oVFD)
}
aDFD.wxXCkey=1
tEFD.wxXCkey=1
eFFD.wxXCkey=1
bGFD.wxXCkey=1
oHFD.wxXCkey=1
xIFD.wxXCkey=1
_(h9ED,lCFD)
_(c8ED,h9ED)
_(e2ED,c8ED)
var b3ED=_v()
_(e2ED,b3ED)
if(_oz(z,100,e,s,gg)){b3ED.wxVkey=1
var oXFD=_n('view')
_rz(z,oXFD,'class',101,e,s,gg)
var fYFD=_mz(z,'view',['catchtap',102,'class',1,'hoverClass',2],[],e,s,gg)
var cZFD=_oz(z,105,e,s,gg)
_(fYFD,cZFD)
_(oXFD,fYFD)
_(b3ED,oXFD)
}
b3ED.wxXCkey=1
_(bIDD,e2ED)
}
bIDD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/merge/merge.wxml'] = [$gwx_XC_69, './modules/car/pages/merge/merge.wxml'];else __wxAppCode__['modules/car/pages/merge/merge.wxml'] = $gwx_XC_69( './modules/car/pages/merge/merge.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/car/pages/merge/merge.wxss'] = setCssToHead([".",[1],"wrap,body{background:#fff}\n.",[1],"wrap{padding:",[0,110]," 0 ",[0,300],";position:relative}\n.",[1],"title{font-size:",[0,40],";font-weight:700;margin-top:",[0,84],"}\n.",[1],"info,.",[1],"title{color:#333;text-align:center}\n.",[1],"info{font-size:",[0,32],";margin-top:",[0,20],";white-space:pre-wrap}\n.",[1],"content-wrap{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-top:",[0,100],"}\n.",[1],"car-wrap,.",[1],"single-car-wrap{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex:0 0 50%;flex:0 0 50%;-webkit-flex-direction:column;flex-direction:column;position:relative}\n.",[1],"content-wrap .",[1],"car-wrap:first-of-type::after{background:#f3f3f3;bottom:0;content:\x22\x22;position:absolute;right:0;top:",[0,126],";width:",[0,2],"}\n.",[1],"bind-info{background:#fff9ee;border-radius:",[0,10],";color:#d48400;display:inline-block;font-size:",[0,24],";padding:",[0,10]," ",[0,20],";text-align:center;white-space:pre-wrap}\n.",[1],"bind-info.",[1],"tai{background:#eff6ff;color:#4a81e4}\n.",[1],"car-logo{height:",[0,190],";width:",[0,264],"}\n.",[1],"car-brand{color:#333;font-size:",[0,32],";margin-bottom:",[0,46],";max-width:",[0,250],";overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"service-item{color:#666;font-size:",[0,26],";height:",[0,36],";line-height:",[0,36],";margin-bottom:",[0,10],";position:relative}\n.",[1],"success::before{background:url(https://static.img.tai.qq.com/mp/car/success-icon.png);background-repeat:no-repeat;background-size:contain;content:\x22\x22;height:",[0,32],";left:",[0,-34],";position:absolute;top:calc(50% - ",[0,16],");width:",[0,32],"}\n.",[1],"bottom-fix{height:",[0,300],"}\n.",[1],"btn-wrap{background:#fff;bottom:0;left:0;padding-bottom:",[0,20],";position:fixed;right:0}\n.",[1],"merge-btn{background:#4880e4;border-radius:",[0,48],";color:#fff;margin:0 ",[0,40],"}\n.",[1],"cancel-btn,.",[1],"merge-btn{font-size:",[0,36],";height:",[0,96],";line-height:",[0,96],";text-align:center}\n.",[1],"cancel-btn{color:#4880e4;margin:",[0,10]," ",[0,40]," 0}\n.",[1],"btn-hover{opacity:.75}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/car/pages/merge/merge.wxss:1:7)",{path:"./modules/car/pages/merge/merge.wxss"});
}