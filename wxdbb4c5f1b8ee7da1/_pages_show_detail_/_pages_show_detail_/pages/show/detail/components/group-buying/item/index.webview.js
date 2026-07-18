$gwx16_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_27 || [];
function gz$gwx16_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'group-buying-item '],[[2,'?:'],[[7],[3,'isLastChild']],[1,'last-child'],[1,'']]])
Z([3,'left-info'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'productName']]])
Z([3,'labels'])
Z([3,'lIndex'])
Z([3,'lItem'])
Z([[6],[[7],[3,'item']],[3,'labels']])
Z([3,'productId'])
Z([3,'label-item'])
Z([3,'item-text'])
Z([a,[[6],[[7],[3,'lItem']],[3,'title']]])
Z([[2,'!=='],[[7],[3,'lIndex']],[[2,'-'],[[6],[[6],[[7],[3,'item']],[3,'labels']],[3,'length']],[1,1]]])
Z([3,'divider'])
Z([3,'price-group'])
Z([3,'price'])
Z([3,'currency'])
Z([3,'¥'])
Z([a,[[6],[[7],[3,'item']],[3,'sellPrice']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'sellPrice']],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z([3,'delete-price'])
Z([a,z[18],[[6],[[7],[3,'item']],[3,'storePrice']]])
Z(z[20])
Z([3,'discount'])
Z([3,'image'])
Z([3,'https://p0.pipi.cn/rock/prod/common/image/e8b16cbb06e2bd3a7045a3ec82031592.png?imageMogr2/thumbnail/2500x2500%3E'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'priceDiscount']],[3,'折']])
Z([[2,'!'],[[7],[3,'timeIsEnd']]])
Z([3,'right-btn time-not-end'])
Z([3,'show'])
Z([a,[[7],[3,'sellTime']]])
Z([3,'buy'])
Z([3,'即将开抢'])
Z([[7],[3,'timeIsEnd']])
Z([3,'right-btn time-end'])
Z([[6],[[7],[3,'item']],[3,'sellNumDesc']])
Z(z[31])
Z([a,[3,'已售'],[[6],[[7],[3,'item']],[3,'sellNumDesc']]])
Z(z[33])
Z([3,'立即抢'])
Z([3,'count-down-text'])
Z([[7],[3,'item']])
Z([3,'onCountDownFinish'])
Z([[6],[[7],[3,'item']],[3,'currentTime']])
Z([[6],[[7],[3,'item']],[3,'endTime']])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_27=true;
var x=['./pages/show/detail/components/group-buying/item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_27_1()
var o8Z=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tA1=_n('view')
_rz(z,tA1,'class',2,e,s,gg)
var eB1=_n('view')
_rz(z,eB1,'class',3,e,s,gg)
var bC1=_oz(z,4,e,s,gg)
_(eB1,bC1)
_(tA1,eB1)
var oD1=_n('view')
_rz(z,oD1,'class',5,e,s,gg)
var xE1=_v()
_(oD1,xE1)
var oF1=function(cH1,fG1,hI1,gg){
var cK1=_n('view')
_rz(z,cK1,'class',10,cH1,fG1,gg)
var lM1=_n('text')
_rz(z,lM1,'class',11,cH1,fG1,gg)
var aN1=_oz(z,12,cH1,fG1,gg)
_(lM1,aN1)
_(cK1,lM1)
var oL1=_v()
_(cK1,oL1)
if(_oz(z,13,cH1,fG1,gg)){oL1.wxVkey=1
var tO1=_n('text')
_rz(z,tO1,'class',14,cH1,fG1,gg)
_(oL1,tO1)
}
oL1.wxXCkey=1
_(hI1,cK1)
return hI1
}
xE1.wxXCkey=2
_2z(z,8,oF1,e,s,gg,xE1,'lItem','lIndex','productId')
_(tA1,oD1)
var eP1=_n('view')
_rz(z,eP1,'class',15,e,s,gg)
var xS1=_n('view')
_rz(z,xS1,'class',16,e,s,gg)
var oT1=_n('text')
_rz(z,oT1,'class',17,e,s,gg)
var fU1=_oz(z,18,e,s,gg)
_(oT1,fU1)
_(xS1,oT1)
var cV1=_oz(z,19,e,s,gg)
_(xS1,cV1)
_(eP1,xS1)
var bQ1=_v()
_(eP1,bQ1)
if(_oz(z,20,e,s,gg)){bQ1.wxVkey=1
var hW1=_n('view')
_rz(z,hW1,'class',21,e,s,gg)
var oX1=_oz(z,22,e,s,gg)
_(hW1,oX1)
_(bQ1,hW1)
}
var oR1=_v()
_(eP1,oR1)
if(_oz(z,23,e,s,gg)){oR1.wxVkey=1
var cY1=_n('view')
_rz(z,cY1,'class',24,e,s,gg)
var oZ1=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(cY1,oZ1)
var l11=_n('view')
_rz(z,l11,'class',27,e,s,gg)
var a21=_oz(z,28,e,s,gg)
_(l11,a21)
_(cY1,l11)
_(oR1,cY1)
}
bQ1.wxXCkey=1
oR1.wxXCkey=1
_(tA1,eP1)
_(o8Z,tA1)
var l9Z=_v()
_(o8Z,l9Z)
if(_oz(z,29,e,s,gg)){l9Z.wxVkey=1
var t31=_n('view')
_rz(z,t31,'class',30,e,s,gg)
var e41=_n('view')
_rz(z,e41,'class',31,e,s,gg)
var b51=_oz(z,32,e,s,gg)
_(e41,b51)
_(t31,e41)
var o61=_n('view')
_rz(z,o61,'class',33,e,s,gg)
var x71=_oz(z,34,e,s,gg)
_(o61,x71)
_(t31,o61)
_(l9Z,t31)
}
var a0Z=_v()
_(o8Z,a0Z)
if(_oz(z,35,e,s,gg)){a0Z.wxVkey=1
var o81=_n('view')
_rz(z,o81,'class',36,e,s,gg)
var f91=_v()
_(o81,f91)
if(_oz(z,37,e,s,gg)){f91.wxVkey=1
var c01=_n('view')
_rz(z,c01,'class',38,e,s,gg)
var hA2=_oz(z,39,e,s,gg)
_(c01,hA2)
_(f91,c01)
}
var oB2=_n('view')
_rz(z,oB2,'class',40,e,s,gg)
var cC2=_oz(z,41,e,s,gg)
_(oB2,cC2)
_(o81,oB2)
var oD2=_n('view')
_rz(z,oD2,'class',42,e,s,gg)
var lE2=_v()
_(oD2,lE2)
if(_oz(z,43,e,s,gg)){lE2.wxVkey=1
var aF2=_mz(z,'group-purchase-count-down',['bind:onCountDownFinish',44,'currentTime',1,'endTime',2],[],e,s,gg)
_(lE2,aF2)
}
lE2.wxXCkey=1
lE2.wxXCkey=3
_(o81,oD2)
f91.wxXCkey=1
_(a0Z,o81)
}
var tG2=_n('view')
_rz(z,tG2,'class',47,e,s,gg)
_(o8Z,tG2)
l9Z.wxXCkey=1
a0Z.wxXCkey=1
a0Z.wxXCkey=3
_(r,o8Z)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/group-buying/item/index.wxml'] = [$gwx16_XC_27, './pages/show/detail/components/group-buying/item/index.wxml'];else __wxAppCode__['pages/show/detail/components/group-buying/item/index.wxml'] = $gwx16_XC_27( './pages/show/detail/components/group-buying/item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/group-buying/item/index.wxss'] = setCssToHead(["@font-face{font-family:DINPro-Bold;src:url(https://obj.pipi.cn/festatic/common/media/1653900797816-DINPro-Bold.OTF)}\n.",[1],"center__v{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"center__h{left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"group-buying-item{border-bottom:",[0,1]," solid #efefef;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-left:",[0,24],";margin-right:",[0,24],";padding-bottom:",[0,20],";padding-top:",[0,20],"}\n.",[1],"group-buying-item .",[1],"count-down-text{color:#fb3e26;font-family:DIN-Bold;font-size:",[0,20],";line-height:",[0,20],";margin-bottom:",[0,4],";margin-top:",[0,8],";text-align:left}\n.",[1],"group-buying-item.",[1],"last-child{border-bottom:0;padding-bottom:0}\n.",[1],"group-buying-item .",[1],"left-info{-webkit-flex:1;flex:1;overflow:hidden}\n.",[1],"group-buying-item .",[1],"title{-webkit-line-clamp:2;-webkit-box-orient:vertical;-webkit-align-content:center;align-content:center;color:#222;display:-webkit-box;font-size:",[0,26],";font-weight:600;line-height:",[0,38],";margin-bottom:",[0,8],";overflow:hidden;text-align:left;text-overflow:-o-ellipsis-lastline;text-overflow:ellipsis}\n.",[1],"group-buying-item .",[1],"labels{display:-webkit-flex;display:flex;margin-bottom:",[0,20],";overflow:hidden;white-space:nowrap}\n.",[1],"group-buying-item .",[1],"labels .",[1],"label-item{color:#666;font-size:0}\n.",[1],"group-buying-item .",[1],"labels .",[1],"label-item .",[1],"item-text{font-size:",[0,22],";font-weight:400}\n.",[1],"group-buying-item .",[1],"labels .",[1],"label-item .",[1],"divider{background:#ccc;display:inline-block;height:",[0,16],";margin-left:",[0,8],";margin-right:",[0,8],";-webkit-transform:scaleX(.5);transform:scaleX(.5);width:",[0,1],"}\n.",[1],"group-buying-item .",[1],"price-group{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;margin-bottom:",[0,4],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"price{color:#f03d37;font-family:DINPro-Bold;font-size:",[0,28],";font-size:",[0,34],";line-height:",[0,24],";margin-right:",[0,4],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"price .",[1],"currency{font-size:",[0,24],";margin-right:",[0,4],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"delete-price{color:#999;font-size:",[0,22],";font-weight:400;line-height:",[0,24],";margin-right:",[0,8],";text-decoration:line-through}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount{-webkit-align-content:center;align-content:center;color:#fa8500;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;height:",[0,28],";margin-left:",[0,10],";position:relative}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount::after{border-bottom:",[0,2]," solid #fa850080;border-radius:",[0,12],";border-right:",[0,2]," solid #fa850080;border-top:",[0,2]," solid #fa850080;box-sizing:border-box;content:\x22\x22;height:200%;position:absolute;-webkit-transform:scale(.5,.5);transform:scale(.5,.5);-webkit-transform-origin:0 0;transform-origin:0 0;width:200%}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount .",[1],"image{height:",[0,28],";left:",[0,-10],";position:absolute;width:",[0,32],"}\n.",[1],"group-buying-item .",[1],"price-group .",[1],"discount .",[1],"text{font-size:",[0,20],";line-height:",[0,30],";padding-left:",[0,24],";padding-right:",[0,6],"}\n.",[1],"group-buying-item .",[1],"right-btn{-webkit-align-self:center;align-self:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;font-size:",[0,22],"}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-end{-webkit-align-items:center;align-items:center;margin-left:",[0,40],"}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-not-end{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-left:",[0,10],";min-width:",[0,200],"}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-not-end .",[1],"show{color:#f03d37;font-family:PingFangSC-Regular}\n.",[1],"group-buying-item .",[1],"right-btn.",[1],"time-not-end .",[1],"buy{font-family:PingFangSC-Medium;opacity:.5}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"show{color:#999;font-family:PingFangSC-Regular;line-height:",[0,28],";margin-bottom:",[0,8],"}\n.",[1],"group-buying-item .",[1],"right-btn .",[1],"buy{background-image:linear-gradient(99deg,#fa5339,#ff6b3b 92%);border-radius:",[0,28],";color:#fff;font-family:PingFangSC-Medium;font-weight:500;height:",[0,56],";line-height:",[0,56],";text-align:center;width:",[0,118],"}\n",],undefined,{path:"./pages/show/detail/components/group-buying/item/index.wxss"});
}