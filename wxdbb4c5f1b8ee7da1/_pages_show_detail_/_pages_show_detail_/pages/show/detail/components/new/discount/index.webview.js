$gwx16_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_38 || [];
function gz$gwx16_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'discount '],[[2,'?:'],[[2,'!'],[[7],[3,'hasDiscount']]],[1,'limitDiscount'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'businessBatchNum']],[1,'mb10'],[1,'']]])
Z([[7],[3,'hasDiscount']])
Z([3,'group'])
Z([[7],[3,'sliceDiscountList']])
Z([3,'type'])
Z(z[6])
Z([3,'label'])
Z([a,[[6],[[7],[3,'typeMapToText']],[[6],[[7],[3,'item']],[3,'type']]]])
Z([3,'content'])
Z([a,[[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'details']],[1,0]],[[6],[[6],[[6],[[7],[3,'item']],[3,'details']],[1,0]],[3,'text']]]])
Z([[7],[3,'businessBatchNum']])
Z([a,[3,'tagCon '],[[2,'?:'],[[7],[3,'showMask']],[1,'scroll'],[1,'']]])
Z([3,'discountTagCon'])
Z([[7],[3,'getbusinessBatchList']])
Z([3,'activityId'])
Z([a,[3,'tag businessBatchTag '],[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'receive'],[1,'']],z[2][3],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'getbusinessBatchList']],[3,'length']],[1,1]]],[1,'last'],[1,'']]])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'couponTagStr']],[[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]],[1,'券'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'receive']])
Z([3,'interval receive-interval'])
Z([3,'interval'])
Z(z[20])
Z(z[18])
Z([a,[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[1,'已领'],[1,'已购']]])
Z(z[18])
Z([a,[[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]],[1,'领取'],[1,'购买']]])
Z([3,'right'])
Z([[7],[3,'canReceive']])
Z([3,'全部'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1662446516279-arrow_left.png'])
Z([3,'查看'])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_38=true;
var x=['./pages/show/detail/components/new/discount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_38_1()
var aJBB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tKBB=_n('view')
_rz(z,tKBB,'class',2,e,s,gg)
var eLBB=_v()
_(tKBB,eLBB)
if(_oz(z,3,e,s,gg)){eLBB.wxVkey=1
var oNBB=_n('view')
_rz(z,oNBB,'class',4,e,s,gg)
var xOBB=_v()
_(oNBB,xOBB)
var oPBB=function(cRBB,fQBB,hSBB,gg){
var cUBB=_n('view')
_rz(z,cUBB,'class',7,cRBB,fQBB,gg)
var oVBB=_n('view')
_rz(z,oVBB,'class',8,cRBB,fQBB,gg)
var lWBB=_oz(z,9,cRBB,fQBB,gg)
_(oVBB,lWBB)
_(cUBB,oVBB)
var aXBB=_n('view')
_rz(z,aXBB,'class',10,cRBB,fQBB,gg)
var tYBB=_oz(z,11,cRBB,fQBB,gg)
_(aXBB,tYBB)
_(cUBB,aXBB)
_(hSBB,cUBB)
return hSBB
}
xOBB.wxXCkey=2
_2z(z,5,oPBB,e,s,gg,xOBB,'item','index','type')
_(eLBB,oNBB)
}
var bMBB=_v()
_(tKBB,bMBB)
if(_oz(z,12,e,s,gg)){bMBB.wxVkey=1
var eZBB=_mz(z,'view',['class',13,'id',1],[],e,s,gg)
var b1BB=_v()
_(eZBB,b1BB)
var o2BB=function(o4BB,x3BB,f5BB,gg){
var h7BB=_n('view')
_rz(z,h7BB,'class',17,o4BB,x3BB,gg)
var o0BB=_n('view')
_rz(z,o0BB,'class',18,o4BB,x3BB,gg)
var lACB=_oz(z,19,o4BB,x3BB,gg)
_(o0BB,lACB)
_(h7BB,o0BB)
var o8BB=_v()
_(h7BB,o8BB)
if(_oz(z,20,o4BB,x3BB,gg)){o8BB.wxVkey=1
var aBCB=_n('view')
_rz(z,aBCB,'class',21,o4BB,x3BB,gg)
_(o8BB,aBCB)
}
else{o8BB.wxVkey=2
var tCCB=_n('view')
_rz(z,tCCB,'class',22,o4BB,x3BB,gg)
_(o8BB,tCCB)
}
var c9BB=_v()
_(h7BB,c9BB)
if(_oz(z,23,o4BB,x3BB,gg)){c9BB.wxVkey=1
var eDCB=_n('span')
_rz(z,eDCB,'class',24,o4BB,x3BB,gg)
var bECB=_oz(z,25,o4BB,x3BB,gg)
_(eDCB,bECB)
_(c9BB,eDCB)
}
else{c9BB.wxVkey=2
var oFCB=_n('span')
_rz(z,oFCB,'class',26,o4BB,x3BB,gg)
var xGCB=_oz(z,27,o4BB,x3BB,gg)
_(oFCB,xGCB)
_(c9BB,oFCB)
}
o8BB.wxXCkey=1
c9BB.wxXCkey=1
_(f5BB,h7BB)
return f5BB
}
b1BB.wxXCkey=2
_2z(z,15,o2BB,e,s,gg,b1BB,'item','index','activityId')
_(bMBB,eZBB)
}
eLBB.wxXCkey=1
bMBB.wxXCkey=1
_(aJBB,tKBB)
var oHCB=_n('view')
_rz(z,oHCB,'class',28,e,s,gg)
var fICB=_v()
_(oHCB,fICB)
if(_oz(z,29,e,s,gg)){fICB.wxVkey=1
var cJCB=_n('view')
var hKCB=_oz(z,30,e,s,gg)
_(cJCB,hKCB)
var oLCB=_n('image')
_rz(z,oLCB,'src',31,e,s,gg)
_(cJCB,oLCB)
_(fICB,cJCB)
}
else{fICB.wxVkey=2
var cMCB=_n('view')
var oNCB=_oz(z,32,e,s,gg)
_(cMCB,oNCB)
var lOCB=_n('image')
_rz(z,lOCB,'src',33,e,s,gg)
_(cMCB,lOCB)
_(fICB,cMCB)
}
fICB.wxXCkey=1
_(aJBB,oHCB)
_(r,aJBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = [$gwx16_XC_38, './pages/show/detail/components/new/discount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = $gwx16_XC_38( './pages/show/detail/components/new/discount/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/new/discount/index.wxss'] = setCssToHead([".",[1],"discount{overflow-x:scroll}\n.",[1],"discount.",[1],"mb10{padding-bottom:",[0,20],"}\n.",[1],"discount.",[1],"limitDiscount{width:90%}\n.",[1],"discount .",[1],"type{height:",[0,34],";margin-bottom:",[0,10],";text-align:left}\n.",[1],"discount .",[1],"type .",[1],"label{background-image:linear-gradient(-60deg,#ff5a5a,#ff766d 94%);border-radius:",[0,4],";color:#fff;display:inline-block;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;height:",[0,28],";line-height:",[0,28],";margin:",[0,-2]," ",[0,6]," 0 0;padding-top:.5px;text-align:center;vertical-align:middle;width:",[0,52],"}\n.",[1],"discount .",[1],"type .",[1],"content{color:#222;display:inline-block;font-family:PingFangSC-Regular;font-size:",[0,22],";overflow:hidden;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap;width:",[0,560],"}\n.",[1],"showDiscountInfo{-webkit-align-items:baseline;align-items:baseline;background:#fff;border-bottom:",[0,1]," solid #f2f2f2;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;position:relative}\n.",[1],"showDiscountInfo .",[1],"mask{background-image:linear-gradient(90deg,hsla(0,0%,100%,0),rgba(0,0,0,.04));height:",[0,72],";position:absolute;right:",[0,96],";top:0;width:",[0,40],"}\n.",[1],"showDiscountInfo .",[1],"tagCon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-right:",[0,20],";margin-top:",[0,14],"}\n.",[1],"showDiscountInfo .",[1],"tagCon.",[1],"has .",[1],"showDiscountInfo .",[1],"tagCon::-webkit-scrollbar{display:none}\n.",[1],"showDiscountInfo .",[1],"tagCon.",[1],"scroll{overflow-x:scroll;overflow-y:hidden}\n.",[1],"showDiscountInfo .",[1],"interval{background:linear-gradient(90deg,#ff867b 1%,#ff6d6d);border-left:",[0,2]," dotted #fff;height:",[0,36],";margin:0 ",[0,9]," 0 ",[0,7],";position:relative;width:",[0,0],"}\n.",[1],"showDiscountInfo .",[1],"interval::before{top:",[0,-6],";-webkit-transform:rotate(45deg);transform:rotate(45deg)}\n.",[1],"showDiscountInfo .",[1],"interval::after,.",[1],"showDiscountInfo .",[1],"interval::before{background:#fff;border-color:transparent #ff867b #ff867b transparent;border-radius:50%;border-style:solid;border-width:",[0,1],";content:\x22\x22;height:",[0,10],";left:",[0,-6],";position:absolute;width:",[0,10],"}\n.",[1],"showDiscountInfo .",[1],"interval::after{bottom:",[0,-6],";-webkit-transform:rotate(225deg);transform:rotate(225deg)}\n.",[1],"showDiscountInfo .",[1],"interval.",[1],"receive-interval{background:#fff;border-left:",[0,2]," dotted #ff867b}\n.",[1],"showDiscountInfo .",[1],"interval.",[1],"receive-interval::after,.",[1],"showDiscountInfo .",[1],"interval.",[1],"receive-interval::before{border-bottom-color:#f03d37;border-right-color:#f03d37}\n.",[1],"showDiscountInfo .",[1],"tag{-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#ff867b 1%,#ff6d6d);border-radius:",[0,6],";color:#fff;display:-webkit-flex;display:flex;font-family:MaoYanHeiTi-DemiBold;font-size:",[0,20],";height:",[0,36],";-webkit-justify-content:center;justify-content:center;letter-spacing:",[0,1],";margin-right:",[0,12],";padding:0 ",[0,8],";white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"discountIcon{background:#fff;height:",[0,36],";width:",[0,16],"}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"businessBatchTag{padding-left:",[0,8],";padding-right:",[0,8],"}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive{background:#fff;color:#f03d37;position:relative}\n.",[1],"showDiscountInfo .",[1],"tag.",[1],"receive::after{border:",[0,2]," solid #f3645f;border-radius:",[0,12],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5,.5);transform:scale(.5,.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"text{padding-top:",[0,2],";white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"tag .",[1],"interval{z-index:1}\n.",[1],"showDiscountInfo .",[1],"right{color:#666;font-size:",[0,22],";height:",[0,32],";position:absolute;right:0;top:",[0,2],"}\n.",[1],"showDiscountInfo .",[1],"right wx-view{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;white-space:nowrap}\n.",[1],"showDiscountInfo .",[1],"right wx-image{height:",[0,32],";width:",[0,32],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/detail/components/new/discount/index.wxss:1:3537)",{path:"./pages/show/detail/components/new/discount/index.wxss"});
}