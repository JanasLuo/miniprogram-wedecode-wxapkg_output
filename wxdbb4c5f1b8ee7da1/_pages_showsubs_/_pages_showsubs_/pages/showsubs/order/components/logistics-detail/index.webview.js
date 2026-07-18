$gwx14_XC_90=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_90 || [];
function gz$gwx14_XC_90_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_90_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_90_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_90_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'deliveryVO']])
Z([3,'logistics-container'])
Z([[6],[[7],[3,'deliveryVO']],[3,'expressNo']])
Z([3,'company'])
Z([3,'name'])
Z([a,[[6],[[7],[3,'deliveryVO']],[3,'expressCompany']],[3,' '],[[6],[[7],[3,'deliveryVO']],[3,'expressNo']]])
Z([3,'copyExpressNo'])
Z([3,'copy'])
Z(z[2])
Z([3,'复制'])
Z([3,'address'])
Z([3,'left'])
Z([3,'icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/order/logistics-address.png'])
Z([3,'right'])
Z([3,'receiver'])
Z([a,[[6],[[7],[3,'deliveryVO']],[3,'recipientName']],z[5][2],[[6],[[7],[3,'deliveryVO']],[3,'recipientMobileNo']]])
Z([3,'detail'])
Z([a,[3,'[收货地址] '],[[6],[[7],[3,'deliveryVO']],[3,'provinceName']],z[5][2],[[6],[[7],[3,'deliveryVO']],[3,'cityName']],z[5][2],[[6],[[7],[3,'deliveryVO']],[3,'districtName']],z[5][2],[[6],[[7],[3,'deliveryVO']],[3,'detailedAddress']]])
Z([[6],[[7],[3,'deliveryVO']],[3,'logisticsDetail']])
Z([3,'list-container'])
Z([[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'hasExpand']]],[[7],[3,'expand']]],[1,'auto-height'],[1,'fix-height']])
Z(z[19])
Z([3,'item-container'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'deliveryVO']],[3,'expressStatus']],[1,3]],[[2,'==='],[[7],[3,'index']],[1,0]]])
Z([3,'logistics-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/order/logistics-done.png'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'deliveryVO']],[3,'expressStatus']],[1,3]],[[2,'==='],[[7],[3,'index']],[1,0]]])
Z(z[25])
Z([3,'https://s0.pipi.cn/wxapp/images/show/order/logistics-active.png'])
Z([a,[[6],[[7],[3,'item']],[3,'context']]])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z([[7],[3,'hasExpand']])
Z([3,'btn-container'])
Z([[7],[3,'expand']])
Z([3,'handleExpand'])
Z([3,'btn-box'])
Z([3,'收起'])
Z([3,'arrow-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/order/arrow-up.png'])
Z([3,'shadow-box'])
Z(z[35])
Z(z[36])
Z([3,'展开'])
Z(z[38])
Z([3,'https://s0.pipi.cn/wxapp/images/show/order/arrow-down.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_90_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_90_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_90=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_90=true;
var x=['./pages/showsubs/order/components/logistics-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_90_1()
var fK9C=_v()
_(r,fK9C)
if(_oz(z,0,e,s,gg)){fK9C.wxVkey=1
var cL9C=_n('view')
_rz(z,cL9C,'class',1,e,s,gg)
var hM9C=_v()
_(cL9C,hM9C)
if(_oz(z,2,e,s,gg)){hM9C.wxVkey=1
var cO9C=_n('view')
_rz(z,cO9C,'class',3,e,s,gg)
var oP9C=_n('text')
_rz(z,oP9C,'class',4,e,s,gg)
var lQ9C=_oz(z,5,e,s,gg)
_(oP9C,lQ9C)
_(cO9C,oP9C)
var aR9C=_mz(z,'text',['bindtap',6,'class',1,'data-text',2],[],e,s,gg)
var tS9C=_oz(z,9,e,s,gg)
_(aR9C,tS9C)
_(cO9C,aR9C)
_(hM9C,cO9C)
}
var eT9C=_n('view')
_rz(z,eT9C,'class',10,e,s,gg)
var bU9C=_n('view')
_rz(z,bU9C,'class',11,e,s,gg)
var oV9C=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(bU9C,oV9C)
_(eT9C,bU9C)
var xW9C=_n('view')
_rz(z,xW9C,'class',14,e,s,gg)
var oX9C=_n('view')
_rz(z,oX9C,'class',15,e,s,gg)
var fY9C=_oz(z,16,e,s,gg)
_(oX9C,fY9C)
_(xW9C,oX9C)
var cZ9C=_n('view')
_rz(z,cZ9C,'class',17,e,s,gg)
var h19C=_oz(z,18,e,s,gg)
_(cZ9C,h19C)
_(xW9C,cZ9C)
_(eT9C,xW9C)
_(cL9C,eT9C)
var oN9C=_v()
_(cL9C,oN9C)
if(_oz(z,19,e,s,gg)){oN9C.wxVkey=1
var o29C=_n('view')
_rz(z,o29C,'class',20,e,s,gg)
var o49C=_n('view')
_rz(z,o49C,'class',21,e,s,gg)
var l59C=_v()
_(o49C,l59C)
var a69C=function(e89C,t79C,b99C,gg){
var xA0C=_n('view')
_rz(z,xA0C,'class',23,e89C,t79C,gg)
var oB0C=_v()
_(xA0C,oB0C)
if(_oz(z,24,e89C,t79C,gg)){oB0C.wxVkey=1
var cD0C=_mz(z,'image',['class',25,'src',1],[],e89C,t79C,gg)
_(oB0C,cD0C)
}
var fC0C=_v()
_(xA0C,fC0C)
if(_oz(z,27,e89C,t79C,gg)){fC0C.wxVkey=1
var hE0C=_mz(z,'image',['class',28,'src',1],[],e89C,t79C,gg)
_(fC0C,hE0C)
}
var oF0C=_n('view')
var cG0C=_oz(z,30,e89C,t79C,gg)
_(oF0C,cG0C)
_(xA0C,oF0C)
var oH0C=_n('view')
var lI0C=_oz(z,31,e89C,t79C,gg)
_(oH0C,lI0C)
_(xA0C,oH0C)
oB0C.wxXCkey=1
fC0C.wxXCkey=1
_(b99C,xA0C)
return b99C
}
l59C.wxXCkey=2
_2z(z,22,a69C,e,s,gg,l59C,'item','index','')
_(o29C,o49C)
var c39C=_v()
_(o29C,c39C)
if(_oz(z,32,e,s,gg)){c39C.wxVkey=1
var aJ0C=_n('view')
_rz(z,aJ0C,'class',33,e,s,gg)
var tK0C=_v()
_(aJ0C,tK0C)
if(_oz(z,34,e,s,gg)){tK0C.wxVkey=1
var eL0C=_mz(z,'view',['bindtap',35,'class',1],[],e,s,gg)
var bM0C=_n('text')
var oN0C=_oz(z,37,e,s,gg)
_(bM0C,oN0C)
_(eL0C,bM0C)
var xO0C=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
_(eL0C,xO0C)
_(tK0C,eL0C)
}
else{tK0C.wxVkey=2
var oP0C=_n('view')
var fQ0C=_n('view')
_rz(z,fQ0C,'class',40,e,s,gg)
_(oP0C,fQ0C)
var cR0C=_mz(z,'view',['bindtap',41,'class',1],[],e,s,gg)
var hS0C=_n('text')
var oT0C=_oz(z,43,e,s,gg)
_(hS0C,oT0C)
_(cR0C,hS0C)
var cU0C=_mz(z,'image',['class',44,'src',1],[],e,s,gg)
_(cR0C,cU0C)
_(oP0C,cR0C)
_(tK0C,oP0C)
}
tK0C.wxXCkey=1
_(c39C,aJ0C)
}
c39C.wxXCkey=1
_(oN9C,o29C)
}
hM9C.wxXCkey=1
oN9C.wxXCkey=1
_(fK9C,cL9C)
}
fK9C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_90";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_90();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/logistics-detail/index.wxml'] = [$gwx14_XC_90, './pages/showsubs/order/components/logistics-detail/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/logistics-detail/index.wxml'] = $gwx14_XC_90( './pages/showsubs/order/components/logistics-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/showsubs/order/components/logistics-detail/index.wxss'] = setCssToHead([".",[1],"logistics-container{background-color:#fff;color:#333}\n.",[1],"logistics-container .",[1],"company{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-size:",[0,26],"}\n.",[1],"logistics-container .",[1],"company .",[1],"name{color:#666}\n.",[1],"logistics-container .",[1],"company .",[1],"copy{border:",[0,2]," solid #d6d1d1;border-radius:",[0,4],";color:#666;font-size:",[0,20],";height:",[0,34],";line-height:",[0,34],";margin-left:",[0,20],";padding:0 ",[0,8],"}\n.",[1],"logistics-container .",[1],"address{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;padding:",[0,30]," 0}\n.",[1],"logistics-container .",[1],"address .",[1],"left{-webkit-flex-shrink:0;flex-shrink:0;padding-left:",[0,6],";padding-right:",[0,34],"}\n.",[1],"logistics-container .",[1],"address .",[1],"left .",[1],"icon{height:",[0,36],";width:",[0,36],"}\n.",[1],"logistics-container .",[1],"address .",[1],"right .",[1],"receiver{font-size:",[0,28],";font-weight:700;line-height:",[0,46],"}\n.",[1],"logistics-container .",[1],"address .",[1],"right .",[1],"detail{font-size:",[0,24],";line-height:",[0,42],"}\n.",[1],"logistics-container .",[1],"list-container{border-top:",[0,2]," solid #e6e6e6;padding-bottom:",[0,20],";padding-top:",[0,40],";position:relative}\n.",[1],"logistics-container .",[1],"item-container{border-left:",[0,4]," dashed #e6e6e6;color:#999;margin-left:",[0,20],";padding:0 0 ",[0,42]," ",[0,48],";position:relative}\n.",[1],"logistics-container .",[1],"item-container:before{background:#e6e6e6;border-radius:",[0,8],";content:\x22\x22;height:",[0,16],";left:",[0,-8],";position:absolute;top:0;width:",[0,16],"}\n.",[1],"logistics-container .",[1],"item-container .",[1],"logistics-icon{height:",[0,36],";left:",[0,-18],";position:absolute;top:",[0,-2],";width:",[0,36],"}\n.",[1],"logistics-container .",[1],"item-container:last-child{border:none}\n.",[1],"logistics-container .",[1],"item-container:first-child{color:#333}\n.",[1],"logistics-container .",[1],"btn-container{border-radius:",[0,20]," ",[0,20]," ",[0,0]," ",[0,0],";bottom:0;left:0;position:absolute;right:0;text-align:center}\n.",[1],"logistics-container .",[1],"arrow-icon{height:",[0,16],";width:",[0,16],"}\n.",[1],"logistics-container .",[1],"shadow-box{background:linear-gradient(180deg,hsla(0,0%,100%,0),#fff);height:",[0,160],"}\n.",[1],"logistics-container .",[1],"btn-box{-webkit-align-items:center;align-items:center;background-color:#fff;color:#666;display:-webkit-flex;display:flex;font-size:",[0,24],";-webkit-justify-content:center;justify-content:center}\n.",[1],"logistics-container .",[1],"btn-box .",[1],"arrow-icon{margin-left:",[0,10],"}\n.",[1],"logistics-container .",[1],"fix-height{height:",[0,260],";overflow:hidden}\n",],undefined,{path:"./pages/showsubs/order/components/logistics-detail/index.wxss"});
}