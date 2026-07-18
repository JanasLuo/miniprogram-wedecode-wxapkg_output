$gwx97_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_28 || [];
function gz$gwx97_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showDiscountList'])
Z([3,'list-bar'])
Z([[2,'==='],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,0]])
Z([3,'coupon-badge hair-border'])
Z([3,'惠'])
Z([a,[[2,'||'],[[6],[[7],[3,'selectedDiscount']],[3,'discountTitle']],[1,'优惠']]])
Z([[2,'==='],[[6],[[7],[3,'usableDiscountList']],[3,'length']],[1,0]])
Z([3,'coupon-txt no-discount'])
Z([3,'暂无可用优惠'])
Z([[6],[[7],[3,'selectedDiscount']],[3,'reducedPrice']])
Z([3,'coupon-txt angle-right'])
Z([a,[[2,'+'],[1,'- ¥ '],[[2,'/'],[[6],[[7],[3,'selectedDiscount']],[3,'reducedPrice']],[1,100]]]])
Z([3,'coupon-txt no-discount angle-right'])
Z([3,'不使用优惠'])
Z([3,'cancelDiscountSelection'])
Z([3,'action-panel-mask'])
Z([[2,'!'],[[7],[3,'isShowTrainDiscount']]])
Z([a,[3,'action-panel '],[[2,'?:'],[[7],[3,'isShowTrainDiscount']],[1,''],[1,'action-panel__hide']]])
Z([3,'action-panel-hd hair-bottom'])
Z([3,'可用优惠'])
Z(z[14])
Z([3,'action-panel-right'])
Z([3,'取消'])
Z([3,'coupon-container'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'usableDiscountList']])
Z([3,'unique'])
Z([3,'selectDiscountHandler'])
Z([3,'coupon-ticket'])
Z([[7],[3,'index']])
Z([3,'coupon-ticket-left'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iconText']],[1,'折']])
Z([3,'coupon-ticket-num'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'discount-unit'])
Z([3,'折'])
Z(z[33])
Z([3,'¥'])
Z([a,z[34][1]])
Z([a,[[6],[[7],[3,'item']],[3,'requirementDesc']]])
Z([3,'coupon-ticket-bottom tc'])
Z([a,[[6],[[7],[3,'item']],[3,'deadlineDesc']]])
Z([3,'coupon-ticket-right'])
Z([3,'angle-check-mark'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'activityId']],[[6],[[7],[3,'userSelectedDiscount']],[3,'activityId']]])
Z([3,'coupon-ticket-title'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[[6],[[7],[3,'item']],[3,'activeRuleDesc']]])
Z([3,'coupon-ticket-bottom'])
Z([a,[[6],[[7],[3,'item']],[3,'endTimeDesc']]])
Z([3,'action-panel-footer hair-top'])
Z([3,'confirmDiscountSelection'])
Z([3,'action-panel-button'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_28=true;
var x=['./train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_28_1()
var eNO=_n('view')
var bOO=_mz(z,'view',['bindtap',0,'class',1,'hidden',1],[],e,s,gg)
var xQO=_n('view')
_rz(z,xQO,'class',3,e,s,gg)
var oRO=_oz(z,4,e,s,gg)
_(xQO,oRO)
_(bOO,xQO)
var fSO=_n('text')
var cTO=_oz(z,5,e,s,gg)
_(fSO,cTO)
_(bOO,fSO)
var oPO=_v()
_(bOO,oPO)
if(_oz(z,6,e,s,gg)){oPO.wxVkey=1
var hUO=_n('text')
_rz(z,hUO,'class',7,e,s,gg)
var oVO=_oz(z,8,e,s,gg)
_(hUO,oVO)
_(oPO,hUO)
}
else if(_oz(z,9,e,s,gg)){oPO.wxVkey=2
var cWO=_n('text')
_rz(z,cWO,'class',10,e,s,gg)
var oXO=_oz(z,11,e,s,gg)
_(cWO,oXO)
_(oPO,cWO)
}
else{oPO.wxVkey=3
var lYO=_n('text')
_rz(z,lYO,'class',12,e,s,gg)
var aZO=_oz(z,13,e,s,gg)
_(lYO,aZO)
_(oPO,lYO)
}
oPO.wxXCkey=1
_(eNO,bOO)
var t1O=_mz(z,'view',['bindtap',14,'class',1,'hidden',2],[],e,s,gg)
_(eNO,t1O)
var e2O=_n('view')
_rz(z,e2O,'class',17,e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',18,e,s,gg)
var o4O=_n('text')
var x5O=_oz(z,19,e,s,gg)
_(o4O,x5O)
_(b3O,o4O)
var o6O=_mz(z,'text',['bindtap',20,'class',1],[],e,s,gg)
var f7O=_oz(z,22,e,s,gg)
_(o6O,f7O)
_(b3O,o6O)
_(e2O,b3O)
var c8O=_n('view')
_rz(z,c8O,'class',23,e,s,gg)
var h9O=_v()
_(c8O,h9O)
var o0O=function(oBP,cAP,lCP,gg){
var tEP=_mz(z,'view',['bindtap',28,'class',1,'data-index',2],[],oBP,cAP,gg)
var eFP=_n('view')
_rz(z,eFP,'class',31,oBP,cAP,gg)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,32,oBP,cAP,gg)){bGP.wxVkey=1
var oHP=_n('view')
_rz(z,oHP,'class',33,oBP,cAP,gg)
var xIP=_n('text')
var oJP=_oz(z,34,oBP,cAP,gg)
_(xIP,oJP)
_(oHP,xIP)
var fKP=_n('text')
_rz(z,fKP,'class',35,oBP,cAP,gg)
var cLP=_oz(z,36,oBP,cAP,gg)
_(fKP,cLP)
_(oHP,fKP)
_(bGP,oHP)
}
else{bGP.wxVkey=2
var hMP=_n('view')
_rz(z,hMP,'class',37,oBP,cAP,gg)
var oNP=_oz(z,38,oBP,cAP,gg)
_(hMP,oNP)
var cOP=_n('text')
var oPP=_oz(z,39,oBP,cAP,gg)
_(cOP,oPP)
_(hMP,cOP)
_(bGP,hMP)
}
var lQP=_n('text')
var aRP=_oz(z,40,oBP,cAP,gg)
_(lQP,aRP)
_(eFP,lQP)
var tSP=_n('view')
_rz(z,tSP,'class',41,oBP,cAP,gg)
var eTP=_oz(z,42,oBP,cAP,gg)
_(tSP,eTP)
_(eFP,tSP)
bGP.wxXCkey=1
_(tEP,eFP)
var bUP=_n('view')
_rz(z,bUP,'class',43,oBP,cAP,gg)
var oVP=_mz(z,'view',['class',44,'hidden',1],[],oBP,cAP,gg)
var xWP=_n('view')
_(oVP,xWP)
_(bUP,oVP)
var oXP=_n('view')
_rz(z,oXP,'class',46,oBP,cAP,gg)
var fYP=_oz(z,47,oBP,cAP,gg)
_(oXP,fYP)
_(bUP,oXP)
var cZP=_n('view')
var h1P=_oz(z,48,oBP,cAP,gg)
_(cZP,h1P)
_(bUP,cZP)
var o2P=_n('view')
_rz(z,o2P,'class',49,oBP,cAP,gg)
var c3P=_oz(z,50,oBP,cAP,gg)
_(o2P,c3P)
_(bUP,o2P)
_(tEP,bUP)
_(lCP,tEP)
return lCP
}
h9O.wxXCkey=2
_2z(z,26,o0O,e,s,gg,h9O,'item','index','unique')
_(e2O,c8O)
var o4P=_n('view')
_rz(z,o4P,'class',51,e,s,gg)
var l5P=_mz(z,'button',['bindtap',52,'class',1],[],e,s,gg)
var a6P=_oz(z,54,e,s,gg)
_(l5P,a6P)
_(o4P,l5P)
_(e2O,o4P)
_(eNO,e2O)
_(r,eNO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'] = [$gwx97_XC_28, './train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'];else __wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxml'] = $gwx97_XC_28( './train/pages/buy/components/train-extendInfo/train-extendInfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/train-extendInfo/train-extendInfo.wxss'] = setCssToHead(["body,body{background-color:#f4f4f4;height:100%}\nwx-button{margin:0;padding:0}\nwx-button,wx-button:after,wx-image{border:0}\nwx-image{margin:0;padding:0;vertical-align:middle}\n.",[1],"list-bar{align-items:center;background:#fff;color:#888;display:flex;font-size:",[0,30],";height:",[0,88],";line-height:",[0,88],";margin:",[0,20]," 0;padding:0 ",[0,32],"}\n.",[1],"angle-right:after{border-right:",[0,2]," solid #888;border-top:",[0,2]," solid #888;content:\x22\x22;display:block;float:right;height:",[0,14],";margin-left:",[0,8],";opacity:.7;position:relative;top:",[0,36],";transform:rotate(45deg);width:",[0,14],"}\n.",[1],"action-panel-mask{background:#000;height:100%;left:0;opacity:.5;position:fixed;top:0;width:100%;z-index:104}\n.",[1],"action-panel{background:#fff;bottom:0;box-sizing:border-box;left:0;position:fixed;transition:all .25s ease-in-out;width:100%;z-index:105}\n.",[1],"action-panel__hide{transform:translate(0,100%)}\n.",[1],"action-panel-hd{color:#888;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";position:relative;text-align:center}\n.",[1],"action-panel-right{color:#b2b2b2;font-size:",[0,30],";height:100%;position:absolute;right:0;top:0;width:",[0,120],"}\n.",[1],"action-panel-footer{box-sizing:border-box;height:",[0,136],";height:calc(",[0,136]," + env(safe-area-inset-bottom) / 2);height:calc(",[0,136]," + constant(safe-area-inset-bottom) / 2);padding:",[0,30]," 0 calc(constant(safe-area-inset-bottom) / 2);position:relative}\n.",[1],"action-panel-button{background-color:#f24e4c;color:#fff;font-size:",[0,36],";margin:0 ",[0,32],"}\n.",[1],"hair-border:before{border:1px solid #eee;content:\x22\x22;display:block;height:200%;left:0;position:absolute;top:0;transform:scale(.5);transform-origin:left top;width:200%}\n.",[1],"hair-top:before{top:0}\n.",[1],"hair-bottom:after,.",[1],"hair-top:before{background-color:#eee;content:\x22\x22;display:block;height:",[0,1],";left:0;position:absolute;transform:scaleY(.5);transform-origin:left bottom;width:200%}\n.",[1],"hair-bottom:after{bottom:0}\n.",[1],"coupon-badge,.",[1],"tc{text-align:center}\n.",[1],"coupon-badge{box-sizing:border-box;color:#f24e4c;display:inline-block;font-size:",[0,24],";line-height:1;margin-right:",[0,12],";padding:",[0,3],";position:relative;top:",[0,-1],"}\n.",[1],"coupon-badge:before{border-color:#f24e4c;border-radius:",[0,12],"}\n.",[1],"coupon-txt{color:#b2b2b2;flex:1;text-align:right}\n.",[1],"coupon-container{height:",[0,522],";overflow-y:auto;padding:",[0,32]," ",[0,32]," 0}\n.",[1],"coupon-ticket{box-sizing:border-box;color:#999;display:flex;font-size:",[0,24],";height:",[0,232],";margin-bottom:",[0,32],";overflow:hidden;position:relative;width:100%}\n.",[1],"coupon-ticket:after,.",[1],"coupon-ticket:before{background-color:#fff;border:",[0,1]," solid #eee;border-radius:50%;content:\x22\x22;display:block;height:",[0,24],";left:",[0,198],";position:absolute;width:",[0,24],";z-index:2}\n.",[1],"coupon-ticket:before{top:",[0,-12],"}\n.",[1],"coupon-ticket:after{bottom:",[0,-12],"}\n.",[1],"coupon-ticket-left{border:1px solid #eee;border-bottom-left-radius:",[0,16],";border-right:none;border-top-left-radius:",[0,16],";box-sizing:border-box;flex-shrink:0;height:100%;padding-left:",[0,32],";padding-top:",[0,28],";position:relative;width:",[0,210],"}\n.",[1],"coupon-ticket-left:before{background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSIxMjAiPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjIwIiBmaWxsPSIjZWVlIi8+PC9zdmc+);background-position:50% 10%;background-repeat:repeat-y;background-size:100% auto;content:\x22\x22;display:block;height:100%;position:absolute;right:",[0,-6],";top:0;width:",[0,6],";z-index:1}\n.",[1],"coupon-ticket-right{border:1px solid #eee;border-bottom-right-radius:",[0,16],";border-left:none;border-top-right-radius:",[0,16],";box-sizing:border-box;height:100%;overflow:hidden;padding-left:",[0,32],";padding-top:",[0,28],";position:relative;width:100%}\n.",[1],"coupon-ticket-right .",[1],"coupon-ticket-bottom{padding-left:",[0,32],"}\n.",[1],"coupon-ticket-bottom{background-color:#f7f7f7;bottom:0;height:",[0,54],";left:0;line-height:",[0,54],";position:absolute;width:100%}\n.",[1],"coupon-ticket-title{color:#353535;font-size:",[0,36],"}\n.",[1],"coupon-ticket-num{color:#f24e4c;font-size:",[0,36],";line-height:1}\n.",[1],"coupon-ticket-num wx-text{font-size:",[0,90],"}\n.",[1],"angle-check-mark{background-color:#ff7710;height:",[0,100],";position:absolute;right:",[0,-50],";top:",[0,-50],";transform:rotate(45deg);width:",[0,100],"}\n.",[1],"angle-check-mark:before{border-bottom:",[0,5]," solid #fff;border-left:",[0,5]," solid #fff;bottom:",[0,14],";box-sizing:border-box;content:\x22\x22;display:block;height:",[0,16],";left:",[0,34],";position:absolute;transform:rotate(-90deg);width:",[0,24],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy/components/train-extendInfo/train-extendInfo.wxss:1:3763)",{path:"./train/pages/buy/components/train-extendInfo/train-extendInfo.wxss"});
}