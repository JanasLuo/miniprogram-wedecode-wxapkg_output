$gwx16_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_17 || [];
function gz$gwx16_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'data']],[[6],[[7],[3,'data']],[3,'id']]])
Z([3,'moduleTap'])
Z([3,'coupon-item-container flex'])
Z([a,[3,'height: '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'couponLabel']],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'couponLabel']],[3,'length']],[1,0]]],[1,'192rpx'],[1,'172rpx']]])
Z([3,'l-dot dot'])
Z([3,'r-dot dot'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'couponLabel']],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'couponLabel']],[3,'length']],[1,0]]])
Z([3,'mall-coupon-tag'])
Z([a,[[6],[[7],[3,'data']],[3,'couponLabel']]])
Z([3,'left-container'])
Z([a,[3,'left-top-container '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'couponLabel']],[[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'couponLabel']],[3,'length']],[1,0]]],[1,'mall-coupon-title'],[1,'']]])
Z([3,'title'])
Z([a,[[2,'||'],[[6],[[7],[3,'data']],[3,'title']],[1,'']]])
Z([3,'deal-tags-container'])
Z([3,'index'])
Z([[6],[[7],[3,'data']],[3,'dealTags']])
Z(z[14])
Z([[7],[3,'item']])
Z([3,'tag-line'])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'index']],[1,0]],[[6],[[7],[3,'item']],[3,'tagText']]])
Z([3,'tag-symbol'])
Z([3,'deal-tags'])
Z([a,[3,'color: '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'tagColor']],[[6],[[7],[3,'item']],[3,'tagColor']],[1,'#666666']]])
Z([a,[[6],[[7],[3,'item']],[3,'tagText']]])
Z([3,'priceInfo-container'])
Z([3,'price-info-container'])
Z([[2,'||'],[[6],[[7],[3,'data']],[3,'price']],[[6],[[7],[3,'data']],[3,'forcePrice']]])
Z([3,'price-icon'])
Z([3,'price-info-icon'])
Z([3,'¥'])
Z([[2,'&&'],[[6],[[7],[3,'data']],[3,'price']],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'price'])
Z([3,'price-info-price'])
Z([a,[[6],[[7],[3,'data']],[3,'price']]])
Z([[7],[3,'forceLogin']])
Z(z[31])
Z([a,[[2,'||'],[[6],[[7],[3,'data']],[3,'forcePrice']],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'discount']],[[7],[3,'showDiscount']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'discount-tag'])
Z([3,'price-info-discount'])
Z([a,[[6],[[7],[3,'data']],[3,'discount']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasPromotionTag']],[[7],[3,'showPromotionTag']]],[[2,'!'],[[7],[3,'forceLogin']]]])
Z([3,'promotion-container'])
Z([3,'price-info-promotion'])
Z([3,'#FFF7F5'])
Z([[6],[[7],[3,'data']],[3,'promotionTag']])
Z([3,'right-container'])
Z([[2,'!=='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'none']])
Z([3,'button-top-container'])
Z([[2,'==='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'countDown']])
Z([[6],[[7],[3,'data']],[3,'countDownEndTime']])
Z([1,false])
Z([3,'#FF4B10'])
Z([[2,'!=='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'countDown']])
Z([3,'button-top-text'])
Z([a,z[22][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'type']],[1,'stockInfo']],[1,'#FF4B10'],[1,'#999999']]])
Z([a,[3,' '],[[6],[[7],[3,'buttonTopTypeInfo']],[3,'text']],[3,' ']])
Z([3,'handleBtn'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'button']],[[2,'==='],[[6],[[6],[[7],[3,'data']],[3,'button']],[3,'clickStatus']],[1,2]]],[1,'button-off buttonText'],[1,'button-on buttonText']])
Z([a,[[2,'||'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'button']],[[6],[[6],[[7],[3,'data']],[3,'button']],[3,'content']]],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'data']],[3,'button']],[[2,'==='],[[6],[[6],[[7],[3,'data']],[3,'button']],[3,'clickStatus']],[1,2]]],[1,'明日再来'],[1,'抢购']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_17=true;
var x=['./mt/components/food/poi-goods-shelf/coupon-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_17_1()
var oFY=_v()
_(r,oFY)
if(_oz(z,0,e,s,gg)){oFY.wxVkey=1
var xGY=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var fIY=_n('view')
_rz(z,fIY,'class',4,e,s,gg)
_(xGY,fIY)
var cJY=_n('view')
_rz(z,cJY,'class',5,e,s,gg)
_(xGY,cJY)
var oHY=_v()
_(xGY,oHY)
if(_oz(z,6,e,s,gg)){oHY.wxVkey=1
var hKY=_n('view')
_rz(z,hKY,'class',7,e,s,gg)
var oLY=_oz(z,8,e,s,gg)
_(hKY,oLY)
_(oHY,hKY)
}
var cMY=_n('view')
_rz(z,cMY,'class',9,e,s,gg)
var oNY=_n('view')
_rz(z,oNY,'class',10,e,s,gg)
var lOY=_n('view')
_rz(z,lOY,'class',11,e,s,gg)
var aPY=_oz(z,12,e,s,gg)
_(lOY,aPY)
_(oNY,lOY)
var tQY=_n('view')
_rz(z,tQY,'class',13,e,s,gg)
var eRY=_v()
_(tQY,eRY)
var bSY=function(xUY,oTY,oVY,gg){
var cXY=_v()
_(oVY,cXY)
if(_oz(z,17,xUY,oTY,gg)){cXY.wxVkey=1
var hYY=_n('view')
_rz(z,hYY,'class',18,xUY,oTY,gg)
var oZY=_v()
_(hYY,oZY)
if(_oz(z,19,xUY,oTY,gg)){oZY.wxVkey=1
var c1Y=_n('view')
_rz(z,c1Y,'class',20,xUY,oTY,gg)
_(oZY,c1Y)
}
var o2Y=_mz(z,'text',['class',21,'style',1],[],xUY,oTY,gg)
var l3Y=_oz(z,23,xUY,oTY,gg)
_(o2Y,l3Y)
_(hYY,o2Y)
oZY.wxXCkey=1
_(cXY,hYY)
}
cXY.wxXCkey=1
return oVY
}
eRY.wxXCkey=2
_2z(z,15,bSY,e,s,gg,eRY,'item','index','index')
_(oNY,tQY)
_(cMY,oNY)
var a4Y=_mz(z,'view',['class',24,'id',1],[],e,s,gg)
var t5Y=_v()
_(a4Y,t5Y)
if(_oz(z,26,e,s,gg)){t5Y.wxVkey=1
var o0Y=_mz(z,'view',['class',27,'id',1],[],e,s,gg)
var fAZ=_oz(z,29,e,s,gg)
_(o0Y,fAZ)
_(t5Y,o0Y)
}
var e6Y=_v()
_(a4Y,e6Y)
if(_oz(z,30,e,s,gg)){e6Y.wxVkey=1
var cBZ=_mz(z,'view',['class',31,'id',1],[],e,s,gg)
var hCZ=_oz(z,33,e,s,gg)
_(cBZ,hCZ)
_(e6Y,cBZ)
}
var b7Y=_v()
_(a4Y,b7Y)
if(_oz(z,34,e,s,gg)){b7Y.wxVkey=1
var oDZ=_n('view')
_rz(z,oDZ,'class',35,e,s,gg)
var cEZ=_oz(z,36,e,s,gg)
_(oDZ,cEZ)
_(b7Y,oDZ)
}
var o8Y=_v()
_(a4Y,o8Y)
if(_oz(z,37,e,s,gg)){o8Y.wxVkey=1
var oFZ=_mz(z,'view',['class',38,'id',1],[],e,s,gg)
var lGZ=_oz(z,40,e,s,gg)
_(oFZ,lGZ)
_(o8Y,oFZ)
}
var x9Y=_v()
_(a4Y,x9Y)
if(_oz(z,41,e,s,gg)){x9Y.wxVkey=1
var aHZ=_mz(z,'view',['class',42,'id',1],[],e,s,gg)
var tIZ=_mz(z,'promotion-tag',['backgroundColor',44,'promotionTag',1],[],e,s,gg)
_(aHZ,tIZ)
_(x9Y,aHZ)
}
t5Y.wxXCkey=1
e6Y.wxXCkey=1
b7Y.wxXCkey=1
o8Y.wxXCkey=1
x9Y.wxXCkey=1
x9Y.wxXCkey=3
_(cMY,a4Y)
_(xGY,cMY)
var eJZ=_n('view')
_rz(z,eJZ,'class',46,e,s,gg)
var bKZ=_v()
_(eJZ,bKZ)
if(_oz(z,47,e,s,gg)){bKZ.wxVkey=1
var oLZ=_n('view')
_rz(z,oLZ,'class',48,e,s,gg)
var xMZ=_v()
_(oLZ,xMZ)
if(_oz(z,49,e,s,gg)){xMZ.wxVkey=1
var fOZ=_mz(z,'count-down',['countDownTime',50,'needDay',1,'textColor',2],[],e,s,gg)
_(xMZ,fOZ)
}
var oNZ=_v()
_(oLZ,oNZ)
if(_oz(z,53,e,s,gg)){oNZ.wxVkey=1
var cPZ=_mz(z,'text',['class',54,'style',1],[],e,s,gg)
var hQZ=_oz(z,56,e,s,gg)
_(cPZ,hQZ)
_(oNZ,cPZ)
}
xMZ.wxXCkey=1
xMZ.wxXCkey=3
oNZ.wxXCkey=1
_(bKZ,oLZ)
}
var oRZ=_mz(z,'text',['catchtap',57,'class',1],[],e,s,gg)
var cSZ=_oz(z,59,e,s,gg)
_(oRZ,cSZ)
_(eJZ,oRZ)
bKZ.wxXCkey=1
bKZ.wxXCkey=3
_(xGY,eJZ)
oHY.wxXCkey=1
_(oFY,xGY)
}
oFY.wxXCkey=1
oFY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/coupon-item/index.wxml'] = [$gwx16_XC_17, './mt/components/food/poi-goods-shelf/coupon-item/index.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/coupon-item/index.wxml'] = $gwx16_XC_17( './mt/components/food/poi-goods-shelf/coupon-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['mt/components/food/poi-goods-shelf/coupon-item/index.wxss'] = setCssToHead([".",[1],"coupon-item-container{align-items:flex-end;background-color:#fff7f5;border:",[0,1]," solid #ffdfd5;border-radius:",[0,24],";box-sizing:border-box;display:flex;flex-direction:row;justify-content:space-between;margin-bottom:",[0,18],";padding:",[0,24],";position:relative}\n.",[1],"flex{display:-webkit-box;display:-moz-box;display:-webkit-flex;display:flex}\n.",[1],"dot{background-color:#fff;border:",[0,1]," solid #ffdfd5;height:",[0,24],";position:absolute;top:50%;transform:translateY(-50%);width:",[0,12],"}\n.",[1],"l-dot{border-left:none;border-radius:0 ",[0,50]," ",[0,50]," 0;left:",[0,-2],"}\n.",[1],"r-dot{border-radius:",[0,50]," 0 0 ",[0,50],";border-right:none;right:",[0,-2],"}\n.",[1],"mall-coupon-tag{background-image:linear-gradient(135deg,#f70,#ff2a10);border-bottom-right-radius:",[0,12],";border-top-left-radius:",[0,12],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,32],";left:0;padding-left:",[0,12],";padding-right:",[0,12],";padding-top:",[0,3],";position:absolute;text-align:center;top:0}\n.",[1],"left-container{flex-shrink:1;height:100%;justify-content:space-between;margin-right:",[0,20],"}\n.",[1],"left-container,.",[1],"left-top-container{display:flex;flex-direction:column;overflow:hidden}\n.",[1],"left-top-container{flex:1}\n.",[1],"title{color:#222;font-family:PingFangSC-Medium;font-size:",[0,32],";font-weight:500;letter-spacing:0;line-height:",[0,32],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"mall-coupon-title{margin-top:",[0,20.5],"}\n.",[1],"deal-tags-container{display:flex;flex-wrap:wrap;height:",[0,24],";margin-top:",[0,12],";overflow:hidden}\n.",[1],"tag-line{align-items:center;display:flex;flex-direction:row}\n.",[1],"deal-tags{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,24],"}\n.",[1],"tag-symbol{background-color:#666;border-radius:",[0,4],";height:",[0,4],";margin-left:",[0,12],";margin-right:",[0,12],";width:",[0,4],"}\n.",[1],"priceInfo-container{align-items:flex-end;display:flex;flex-direction:row;flex-wrap:wrap;height:",[0,34],";justify-content:flex-start;overflow:hidden;white-space:nowrap}\n.",[1],"price-icon{color:#ff4b10;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,24],"}\n.",[1],"price{color:#ff4b10;font-family:MTfin-bold2\\.0;font-size:",[0,36],";font-weight:700;line-height:",[0,36],";margin-bottom:",[0,-2],";margin-right:",[0,8],"}\n.",[1],"discount-tag{border:",[0,1]," solid #ff4b10;border-radius:",[0,6],";color:#ff4b10;flex-shrink:0;font-family:PingFangSC-Regular;font-size:",[0,20],";line-height:",[0,24],";padding:",[0,2]," ",[0,6],"}\n.",[1],"promotion-container{align-items:center;display:flex;flex-direction:row;flex-shrink:1;margin-left:",[0,8],";padding-top:",[0,1.5],"}\n.",[1],"right-container{align-items:flex-end;display:flex;flex-direction:column;flex-shrink:0;justify-content:flex-end;overflow:hidden}\n.",[1],"button-top-container{align-items:center;display:flex;margin-bottom:",[0,6],"}\n.",[1],"button-top-text{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:500;letter-spacing:0;line-height:",[0,24],"}\n.",[1],"button-on{background-image:linear-gradient(135deg,#f70,#ff4b10);border:0 solid #000}\n.",[1],"button-off,.",[1],"button-on{border-radius:",[0,30],";margin-top:",[0,3],";padding:",[0,10]," ",[0,24],"}\n.",[1],"button-off{background-image:linear-gradient(135deg,#ff8225,#ff4b10);opacity:.5}\n.",[1],"buttonText{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,28],"}\n",],undefined,{path:"./mt/components/food/poi-goods-shelf/coupon-item/index.wxss"});
}