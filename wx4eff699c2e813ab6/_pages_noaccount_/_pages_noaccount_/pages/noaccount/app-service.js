var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/noaccount/OpenAccount/OpenTransferPage.json'] = {"component":true,"usingComponents":{"open-transfer-page-b":"/pages/noaccount/OpenAccount/OpenTransferPageB","trade-page":"/pages/noaccount/index","broker-plugin":"/components/brokerPlugin","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/noaccount/OpenAccount/OpenTransferPageB.json'] = {"component":true,"usingComponents":{"zxg-webview":"/components/webView","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/noaccount/index.json'] = {"componentPlaceholder":{"bind-account":"view","custom-modal":"view","loading":"view"},"usingComponents":{"bind-account":"/pages/apply/bindAccount","custom-modal":"/pages/apply/components/CustomModal","no-account":"/pages/noaccount/st-openaccount-home/src/pages/lite","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/noaccount/st-openaccount-home/src/components/OpenBtn.json'] = {"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"component":true};
		__wxAppCode__['pages/noaccount/st-openaccount-home/src/components/SubscribePopup.json'] = {"component":true,"usingComponents":{"pop-up":"/pages/asyncCom/stock-ui/mp/mp-popup/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"pop-up":"view"}};
		__wxAppCode__['pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.json'] = {"component":true,"usingComponents":{"wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
		__wxAppCode__['pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.json'] = {"component":true,"usingComponents":{"action-sheet":"/pages/asyncCom/stock-ui/mp/action-sheet/index","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"},"componentPlaceholder":{"action-sheet":"view"}};
		__wxAppCode__['pages/noaccount/st-openaccount-home/src/pages/lite.json'] = {"component":true,"usingComponents":{"select-broker-sheet":"/pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet","dealer-rigths":"/pages/noaccount/st-openaccount-home/src/components/dealerRights/lite","open-button":"/pages/noaccount/st-openaccount-home/src/components/OpenBtn","subscribe-popup":"/pages/noaccount/st-openaccount-home/src/components/SubscribePopup","broker-choose":"/pages/noaccount/st-openaccount-home/src/components/BrokerChoose","wxml-to-canvas":"/wxcomponents/wxml-to-canvas/index","tab-host":"/components/TabHost","tab-view":"/components/TabView","st-tab-bar":"/components/TabBar/TabBar","st-status":"/node-modules/@tencent/st-status/mp/index","mp-privacy-dialog":"/components/PrivacyDialog/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx3 || [];
__WXML_GLOBAL__.ops_set.$gwx3=z;
__WXML_GLOBAL__.ops_init.$gwx3=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx3();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/noaccount/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/noaccount/common/vendor"],{4388:function(n,o,c){c.d(o,"a",(function(){return B}));var t="/pages/index/trade",a="anim",e="infodetail",E="my",B=("".concat(t,"?openfrom=").concat(a),"".concat(t,"?openfrom=").concat(e),"".concat(t,"?openfrom=").concat(E),{NO_SUBSCRIBE_NO_OPEN:"NO_SUBSCRIBE_NO_OPEN",SUBSCRIBED_NO_OPEN:"SUBSCRIBED_NO_OPEN",NO_SUBSCRIBE_OPENED:"NO_SUBSCRIBE_OPENED",SUBSCRIBED_OPENED:"SUBSCRIBED_OPENED"})},f708:function(n,o,c){c.d(o,"a",(function(){return t}));var t=function(){try{var n=(wx.getAppBaseInfo&&wx.getAppBaseInfo()||wx.getSystemInfoSync()).host,o=void 0===n?{}:n;return null==o?void 0:o.appId}catch(n){}}}}]);
},{isPage:false,isComponent:false,currentFile:'pages/noaccount/common/vendor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/noaccount/st-openaccount-home/common/vendor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/common/vendor"],{"0ee1":function(e,t,n){n.d(t,"h",(function(){return o})),n.d(t,"i",(function(){return a})),n.d(t,"g",(function(){return c})),n.d(t,"j",(function(){return u})),n.d(t,"b",(function(){return l})),n.d(t,"c",(function(){return s})),n.d(t,"a",(function(){return d})),n.d(t,"e",(function(){return f})),n.d(t,"f",(function(){return p})),n.d(t,"d",(function(){return h}));var r,i,o={rights:[{icon:"https://st.gtimg.com/pics/20221125_fk03t71zgnd.png",title:"特色决策锦囊",text:"智能选股，投资更聪明"},{icon:"https://st.gtimg.com/pics/20221125_5nstykgq8to.png",title:"账户智能分析",text:"复盘盈亏，交易更高效"},{icon:"https://st.gtimg.com/pics/20221125_8ery6n56o2x.png",title:"便捷交易能力",text:"极速下单，买卖更高效"},{icon:"https://st.gtimg.com/pics/20221125_8vak2g12rci.png",title:"佣金费率万2.5",text:"笔笔划算，省钱又省心"}],rightsRed:[{icon:"https://st.gtimg.com/design/cd9ff3303f7ec0670b5815cb0de62f8a.png",title:"特色决策锦囊",text:"智能选股，投资更聪明"},{icon:"https://st.gtimg.com/design/fde3b9922656f61a21a45bb5b87a685f.png",title:"账户智能分析",text:"复盘盈亏，交易更高效"},{icon:"https://st.gtimg.com/design/8fba11bbf3f860e092eff38e79348e98.png",title:"便捷交易能力",text:"极速下单，买卖更高效"},{icon:"https://st.gtimg.com/design/f5c550510f716fa3e938f7f80959d961.png",title:"费率最低至万2.3",text:"笔笔划算，省钱又省心"}],rightsOem:[{icon:"https://st.gtimg.com/design/a006c76a7cb5d6abcef95923ef9a7702.png",title:"8.18%约定年化收益",text:"满额购入到期收益约280+"},{icon:"https://st.gtimg.com/design/2591d3846c51f4eb1c505bf1ec8bac6c.png",title:"择时选择工具",text:"智能选股，提升决策成功率"},{icon:"https://st.gtimg.com/design/f9e96c4234443667a26271659072e22f.png",title:"微信便捷交易",text:"闪电下单，把握买卖时机"},{icon:"https://st.gtimg.com/design/5593be7650263a70052aef643ee8cfd7.png",title:"新客多重礼",text:"入金最高可抽188元红包"}],rightsLite:[{icon:"https://st.gtimg.com/design/3ffb9d7f39d6611be47da80f54d0af60.png",title:"便捷",text:"微信直达"},{icon:"https://st.gtimg.com/design/fa08abb03069c22778c5b7c5017da109.png",title:"高效",text:"智能盯盘"},{icon:"https://st.gtimg.com/design/1b3d6aef1b40a190be14c9560d9e5153.png",title:"靠谱",text:"诊股扫雷"},{icon:"https://st.gtimg.com/design/7f3163f37b09e851c3adf3d5fc38a39d.png",title:"简洁",text:"极致体验"}]},a={normal:{light:"https://st.gtimg.com/design/edcca6eaa8a77afc5261ec11d130d6bf.png",dark:"https://st.gtimg.com/design/a753c5e82dca88bbe8adbdfc4d53d534.png"},Zxg:{light:"https://st.gtimg.com/design/0f02fc56e9add50ed1b549bad5ff7acf.png.png",dark:"https://st.gtimg.com/design/2f5cc52e585d68dbb0b19f7c2aaa0cb6.png.png"},Wzq:{light:"https://st.gtimg.com/design/a8ae900da87bbbc9405824ecf4b52859.png"}},c={mobile_recharge:"https://st.gtimg.com/design/565c6b213d02b53651f2199310c7df48.png",credit_card:"https://st.gtimg.com/design/d99c2a382999dd61a38eb36361cc5354.png"},u={helperSheet:{appid:"act",schemaid:"noaccount_helpersheet",schemakey:"ddaa1eee8f454627920e2cb075b72224",filter:"isShow=1"},retainModal:{appid:"act",schemaid:"retain_modal_config",schemakey:"f77e0df947314cfe8d37fc50ad48be80",filter:"isShow=1"},statData:{appid:"act",schemaid:"noaccount_config_plan",schemakey:"88cb6c528ab849a6afd8ef287f537f9e",size:"total",exclude:"desc",filter:encodeURIComponent("config_key!=jump_link")}};(i=r||(r={})).LIST="0",i.MODIFY="1",i.HOST_LIST_ONLY="2";var l={APPLY:"apply",BIND:"bind",SELECT:"select",MANAGE:"manage",ENTER:"enter",SWITCH:"switch"},s={CHECK:"check",ARROW:"arrow",BUTTON:"button"},d="stock://apply/curdealer",f="stock://statDataI",p="stock://statDataO",h={topImg:"top_img",btnText:"btn_text",popText:"pop_text",btnImg:"btn_img",actTemp:"act_temp",rightsAdImg:"rights_ad_img",popupRetain:"popup_retain",disableSwitch:"disable_switch",hideHelper:"hide_helper",hideBindEnter:"hide_bindenter"}},"61a6":function(e,t,n){n.d(t,"e",(function(){return l})),n.d(t,"b",(function(){return s})),n.d(t,"c",(function(){return d})),n.d(t,"d",(function(){return f})),n.d(t,"a",(function(){return p}));var r,i=n("9051"),o=n("fc2c"),a=(n.n(o),("mp"===i.e.ENV?{IS_ZXG:!1}:Object(o.detect)().env).IS_ZXG,"https://wzq.tenpay.com/cgi-bin/"),c="https://proxy.finance.qq.com/",u="report.fcgi";(r||(r={})).GET="GET";var l=function(e,t){var n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},o=Object.assign({subs_channel_i:e,subs_channel_o:t,action:"report_subs_channel"},n);i.e.request(a+u,r.GET,Object.assign({},o)).then((function(e){return e})).catch((function(e){return e}))},s=function(e){var t={};return t="etf_overseas"==e?{fund_type:"inner",board_type:"etf_overseas",sort_type:"priceRatioD5",direct:"down",label:"23,12,24,25,26,11",count:5,app:"wzqxcx"}:{fund_type:"inner",board_type:"etf_all",selector:"in_fund_type%3Dscale%2Cindustry%2Ctheme",sort_type:"priceRatioD5",direct:"down",label:"23,12,24,25,26,11",count:5,app:"wzqxcx"},i.e.request(c+"cgi/cgi-bin/rank/fund/getList",r.GET,Object.assign({},t)).then((function(e){return e}))},d=function(){var e={app:"wzqxcx"};return i.e.request(c+"ifzqgtimg/appstock/app/ReverseRepo/get",r.GET,Object.assign({},e)).then((function(e){return e}))},f=function(e){return i.e.request("https://proxy.finance.qq.com/ifzqgtimg/appstock/app/ReverseRepo/get",r.GET,Object.assign(Object.assign({},e),{app:"wzqxcx"})).then((function(e){return e})).catch((function(e){return e}))},p=function(e){return i.e.request("https://proxy.finance.qq.com/ifzqfinance/stock/notice/ipo/search",r.GET,Object.assign(Object.assign({},e),{market:"hs",detail:1,sgrq:1,app:"wzqxcx"})).then((function(e){return e})).catch((function(e){return e}))}},"6c10":function(e,t,n){},7765:function(e,t,n){n.d(t,"a",(function(){return z}));var r,i=n("a34a"),o=n.n(i),a=n("ed09"),c=n("9051"),u=n("fc2c"),l=n("5c8a"),s=function(e,t,n,r){return new(n||(n=Promise))((function(i,o){function a(e){try{u(r.next(e))}catch(e){o(e)}}function c(e){try{u(r.throw(e))}catch(e){o(e)}}function u(e){e.done?i(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(a,c)}u((r=r.apply(e,t||[])).next())}))};r=n("5684");var d="mp"===c.e.ENV?{IS_ZXG:!1,IS_QUICK_APP:!1}:Object(u.detect)().env;d.IS_ZXG,d.IS_QUICK_APP;var f={get:function(e){return s(this,void 0,void 0,o.a.mark((function t(){var n,i,a,c,u;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.filter,a="mina_wzq",c=[],(i=void 0===n?"":n)&&(c.push(decodeURIComponent(i)),c.push("&")),c.push("platform=".concat(a)),i=encodeURIComponent(c.join("")),t.next=6,r.get(Object.assign(Object.assign({},e),{filter:i}));case 6:return u=t.sent,t.abrupt("return",u);case 8:case"end":return t.stop()}}),t)})))}},p=n("0ee1"),h=n("57fb"),v=function(e,t,n,r){return new(n||(n=Promise))((function(i,o){function a(e){try{u(r.next(e))}catch(e){o(e)}}function c(e){try{u(r.throw(e))}catch(e){o(e)}}function u(e){e.done?i(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(a,c)}u((r=r.apply(e,t||[])).next())}))},g="mp"===c.e.ENV?{}:new h.c(null),b="mp"===c.e.ENV?{IS_ZXG:!1,IS_WEIXIN:!1,IS_MINA:!1}:Object(u.detect)().env,m=b.IS_ZXG;function y(e,t,n){var r=Object(a.ref)(!1),i=Object(a.ref)(!1),u=Object(a.ref)(2),s=Object(a.ref)(!1),d=Object(a.ref)(!1),h=c.e.getSession("mpwzq".concat("-actChannelProvider")),b=Object(a.ref)(h||""),y=Object(a.ref)(!0),_=Object(a.inject)("store",{}),S=Object(a.reactive)({detailCur:"",detailZdf:"",detailName:"",detailFiveZdf:0,fullcode:""}),w=Object(a.computed)((function(){var e,t;return"".concat(null===(t=null===(e=null==n?void 0:n.curBrokerItem)||void 0===e?void 0:e.value)||void 0===t?void 0:t.name,'<span style="color: #3077EC">权益说明</span>')}));function I(){var t;return v(this,void 0,void 0,o.a.mark((function n(){var r,i,a;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if((r=c.e.getSession("mpwzq".concat("-applyMatchedConfig"))||[]).length){n.next=14;break}return n.prev=2,n.next=5,f.get(p.j.statData);case 5:i=n.sent,a=(null===(t=null==e?void 0:e.routeQuery)||void 0===t?void 0:t.stat_data)||"",a=c.e.getSession(p.f)||c.e.getSession(p.e)||a,r=i.data.filter((function(e){return""===e.channel||e.channel===a})),c.e.setSession("mpwzq".concat("-applyMatchedConfig"),r),n.next=14;break;case 12:n.prev=12,n.t0=n.catch(2);case 14:k(r.filter((function(e){return"rights"===e.config_key}))),x(r.filter((function(e){return"rights_sheet"===e.config_key}))),j(r.filter((function(e){return"rights_sheet"!==e.config_key&&"rights"!==e.config_key}))),O(r.filter((function(e){return"apply_shelves_card"===e.config_key})));case 18:case"end":return n.stop()}}),n,null,[[2,12]])})))}function k(e){C(e),e.length&&e.forEach((function(e){n.applyDealerListNew.value.forEach((function(t){var n;e.dealer_code==t.code&&4!==t.rights.length&&(t.rights=(null===(n=e.config_value)||void 0===n?void 0:n.rights)||[])}))})),n.applyDealerListNew.value.forEach((function(e){var t;4!==(null===(t=e.rights)||void 0===t?void 0:t.filter((function(e){return e.icon&&e.title&&e.text})).length)&&(e.rights=m?e.defaultRightsRed:e.defaultRightsnormal)})),u.value=4,i.value=!0}function x(e){C(e),e.length&&e.forEach((function(e){n.applyDealerListNew.value.forEach((function(t){e.dealer_code==t.code&&!t.rightsSheet.length&&(t.rightsSheet=e.config_value.rights_sheet||[])}))}))}function j(t){C(t),t.reverse(),null!=t&&t.length&&t.forEach((function(t){n.applyDealerListNew.value.forEach((function(n){var r,i,o,a,c,u,l,s,d,f,h,v,g,b,m,y,_,S,w,I;if(t.dealer_code==n.code)switch(t.config_key){case p.d.topImg:n.topLight=(null===(r=t.config_value)||void 0===r?void 0:r.top_light)||n.topLight,n.topDark=(null===(i=t.config_value)||void 0===i?void 0:i.top_dark)||n.topDark,n.topText=(null===(o=t.config_value)||void 0===o?void 0:o.top_text)||n.topText;break;case p.d.btnText:n.btnText=(null===(a=t.config_value)||void 0===a?void 0:a.btn_text)||n.btnText;break;case p.d.popText:n.popText=(null===(c=t.config_value)||void 0===c?void 0:c.pop_text)||"",n.ipShow=!(null===(u=t.config_value)||void 0===u||!u.pop_text);break;case p.d.btnImg:n.btnImg=null===(l=t.config_value)||void 0===l?void 0:l.btn_img;break;case p.d.actTemp:n.tradeActTemp=(null===(s=t.config_value)||void 0===s?void 0:s.act_temp)||n.tradeActTemp;break;case p.d.rightsAdImg:n.rightsAdImg=t.config_value;break;case p.d.popupRetain:n.popupRetain=t.config_value;break;case p.d.disableSwitch:n.disableSwitch=null!==(v=null!==(f=t.config_value[null===(d=null==e?void 0:e.routeQuery)||void 0===d?void 0:d.scene])&&void 0!==f?f:null===(h=t.config_value)||void 0===h?void 0:h.default)&&void 0!==v&&v;break;case p.d.hideHelper:n.hideHelper=null!==(y=null!==(b=t.config_value[null===(g=null==e?void 0:e.routeQuery)||void 0===g?void 0:g.scene])&&void 0!==b?b:null===(m=t.config_value)||void 0===m?void 0:m.default)&&void 0!==y&&y;break;case p.d.hideBindEnter:n.hideBindEnter=null!==(I=null!==(S=t.config_value[null===(_=null==e?void 0:e.routeQuery)||void 0===_?void 0:_.scene])&&void 0!==S?S:null===(w=t.config_value)||void 0===w?void 0:w.default)&&void 0!==I&&I}}))})),r.value=!0}function O(e){return v(this,void 0,void 0,o.a.mark((function t(){return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:try{null!=e&&e.length&&e.forEach((function(e){n.applyDealerListNew.value.filter((function(t){e.dealer_code==t.code&&!t.shelvesCardConfig&&e.config_value&&_.dispatch&&_.dispatch("qianji/saveApplyShelevsCardWujiConfig",e.config_value)}))}))}catch(e){}case 1:case"end":return t.stop()}}),t)})))}function C(e){e.sort((function(e,t){return e.channle<t.channel?1:e.channel>t.channel?-1:0}))}function E(){var t=null==e?void 0:e.routeQuery;!t||"detail"!==t.from&&"stockdetail"!==t.from?d.value=!1:function(){v(this,void 0,void 0,o.a.mark((function t(){var n,r,i,a,c,u;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e&&e.routeQuery,r=n.stockCode,i=n.stockMarket,!r||!i.toString()){t.next=22;break}return t.prev=2,t.next=5,g.getKline({scode:r,limit:5,fq:1,kline:1,market:i,end:""});case 5:a=t.sent,c=a.data,u={0:".SZ",1:".SH",p:""},S.detailCur=c.qt&&c.qt.fields[3],S.detailZdf=c.qt&&c.qt.fields[32],S.detailName=c.qt&&c.qt.fields[1],S.fullcode=c.qt&&c.qt.fields[2]+u[i],c.qt.fields[40]?(d.value=!1,y.value=!1):(S.detailFiveZdf=q(c),d.value=!0),t.next=20;break;case 15:t.prev=15,t.t0=t.catch(2),d.value=!1,y.value=!1;case 20:t.next=23;break;case 22:y.value=!1;case 23:case"end":return t.stop()}}),t,null,[[2,15]])})))}()}function q(e){var t=[];e.nodes.forEach((function(e){return t.push(+e.low)}));var n=+e.qt.fields[3],r=Math.min.apply(Math,t),i=[];e.nodes.forEach((function(e){return i.push(+e.high)}));var o=Math.max.apply(Math,i);return(n-r)/r>.1?(n-r)/r*100:(o-n)/o*100-(n-r)/r*100-2>=0?0-(o-n)/o*100:+(n-r)/r*100}return{headShow:r,rightsReadyFlag:i,rightsCounts:u,oemIpShow:s,isShowDetail:d,actChannelProvider:b,hasDetailRights:y,detailInfo:S,dealerRightsSheetTitle:w,setDefaultConfig:function(){var t,r;n.applyDealerListNew.value=Object(l.a)(e.applyBrokerList),m?(t=p.i.Zxg.light,r=p.i.Zxg.dark):(t=p.i.normal.light,r=p.i.normal.dark),n.applyDealerListNew.value.forEach((function(e){var n;n=p.h.rightsLite,e.defaultRightsnormal=n,e.defaultRightsRed=p.h.rightsRed,e.topText="在微信里管理你的股票账户",e.rights=[],e.rightsSheet=[],e.topLight=t,e.topDark=r,e.ipShow=!1,e.btnText="马上开户",e.btnImg="",e.popText="",e.tradeActTemp="",e.rightsAdImg={},e.popupRetain={},e.disableSwitch=!1,e.hideHelper=!1,e.hideBindEnter=!1}))},getWujiConfig:I,watchRouteQuery:function(t){var n,r,i;return v(this,void 0,void 0,o.a.mark((function a(){var u,l,s,d,f;return o.a.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:o.next=18;break;case 4:if((null==t?void 0:t.from)&&"stockdetail"!==(null==t?void 0:t.from)){o.next=18;break}return o.next=9,null===(r=null===(n=e.apiSets)||void 0===n?void 0:n.applyIns)||void 0===r?void 0:r.fetchGuideOpenaccountStage();case 9:return u=o.sent,l=u.retcode,s=u.stage,d=u.channel_provider,o.next=13,I();case 13:if(f=null===(i=e.curBrokerItem)||void 0===i?void 0:i.rightsAdImg,0!=+l||2!=+s||!d||!f[d]){o.next=18;break}return b.value=d,c.e.setSession("mpwzq".concat("-actChannelProvider"),d),o.abrupt("return");case 18:E();case 19:case"end":return o.stop()}}),a)})))},rightsClick:function(){c.e.report("trade.apply.homepage.right_click")}}}b.IS_WEIXIN,b.IS_MINA;var _=n("5f03"),S=n("61a6");function w(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=n){var r,i,o,a,c=[],u=!0,l=!1;try{if(o=(n=n.call(e)).next,0===t){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=o.call(n)).done)&&(c.push(r.value),c.length!==t);u=!0);}catch(e){l=!0,i=e}finally{try{if(!u&&null!=n.return&&(a=n.return(),Object(a)!==a))return}finally{if(l)throw i}}return c}}(e,t)||function(e,t){if(e){if("string"==typeof e)return I(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return I(e,t)}}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function I(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}var k=function(e,t,n,r){return new(n||(n=Promise))((function(i,o){function a(e){try{u(r.next(e))}catch(e){o(e)}}function c(e){try{u(r.throw(e))}catch(e){o(e)}}function u(e){e.done?i(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(a,c)}u((r=r.apply(e,t||[])).next())}))},x="mp"===c.e.ENV?{IS_WEIXIN:!1,IS_MINA:!1}:Object(u.detect)().env;function j(e){var t=Object(a.getCurrentInstance)().proxy||Object(a.getCurrentInstance)(),n=Object(a.ref)(!1),r=Object(a.inject)("store",{}),i=Object(a.inject)("renderPositionToComponentFromPool",(function(e){})),u=Object(a.ref)(0),l=Object(a.inject)("positionToComponentPool",{});function s(){var e=c.e.getSession("stock/delivery-trace-id");e&&c.e.report("trade.apply.homepage.pageversion.show",{trace_id:e||""})}function d(e){var n,r,l,d=this,p=e.config,h=e.broker;"ApplyCard"===(null!==(n=null==p?void 0:p[0])&&void 0!==n&&n.component_info?JSON.parse(null===(r=null==p?void 0:p[0])||void 0===r?void 0:r.component_info):{}).name?(u.value=1,Object(a.nextTick)((function(){return k(d,void 0,void 0,o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:f(h),i(t.$options.name),s();case 3:case"end":return e.stop()}}),e)})))}))):null!==(l=null==p?void 0:p[0])&&void 0!==l&&l.f_trace_id?(u.value=2,s()):u.value=2,0!=u.value&&c.e.setSession("qianji_applycard_dpresult",{sessionPage:u.value,sessionPageConfig:p})}function f(e){var t,n,i,a,c,u,l,s,d,f;return k(this,void 0,void 0,o.a.mark((function p(){var h,v,g,b,m,y;return o.a.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return o.prev=0,h={etfag:[],etfqq:[],gzlc:{highLightZxj:""}},o.next=4,Promise.allSettled([Object(S.c)(),Object(S.b)("etf_all"),Object(S.b)("etf_overseas")]);case 4:(v=o.sent)&&(g=w(v,3),b=g[0],m=g[1],y=g[2],"fulfilled"===b.status&&0==(null===(t=b.value)||void 0===t?void 0:t.code)&&(h.gzlc.highLightZxj=(null===(a=null===(i=null===(n=b.value)||void 0===n?void 0:n.data)||void 0===i?void 0:i.highLight)||void 0===a?void 0:a.zxj)||""),"fulfilled"===m.status&&0==(null===(c=m.value)||void 0===c?void 0:c.code)&&(h.etfag=null===(l=null===(u=m.value)||void 0===u?void 0:u.data)||void 0===l?void 0:l.rank_list),"fulfilled"===y.status&&0==(null===(s=y.value)||void 0===s?void 0:s.code)&&(h.etfqq=null===(f=null===(d=y.value)||void 0===d?void 0:d.data)||void 0===f?void 0:f.rank_list)),r.dispatch&&(null==r||r.dispatch("qianji/saveApplyShelevsCardHqConfig",Object.assign({curBrokerCode:(e.value||e).toString()},h))),o.next=12;break;case 9:o.prev=9,o.t0=o.catch(0);case 12:case"end":return o.stop()}}),p,null,[[0,9]])})))}var p=function(){};return Object(a.onUnmounted)((function(){p()})),{initShelves:function(e){var h,v,g,b,m,y=this,_=e.broker;if(n.value){var S=(c.e.getSession("qianji_applycard_dpresult")||{}).sessionPage;S&&null!=l&&l[t.$options.name]?(u.value=S,1==u.value&&Object(a.nextTick)((function(){return k(y,void 0,void 0,o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:f(_),i(t.$options.name),s();case 3:case"end":return e.stop()}}),e)})))}))):null!==(v=null===(h=null==r?void 0:r.state)||void 0===h?void 0:h.qianji)&&void 0!==v&&v.deliveryConfig?d({config:null===(b=null===(g=null==r?void 0:r.state)||void 0===g?void 0:g.qianji)||void 0===b?void 0:b.deliveryConfig,broker:_}):p=Object(a.watch)((function(){var e,t;return null===(t=null===(e=null==r?void 0:r.state)||void 0===e?void 0:e.qianji)||void 0===t?void 0:t.deliveryConfig}),(function(e,t){d({config:e,broker:_})}),{deep:!0})}else u.value=2;m&&clearTimeout(m),m=null,m=setTimeout((function(){0===u.value&&(u.value=2)}),2100)},storeShelvesCardHqConfig:f,pageVersion:u}}function O(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=n){var r,i,o,a,c=[],u=!0,l=!1;try{if(o=(n=n.call(e)).next,0===t){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=o.call(n)).done)&&(c.push(r.value),c.length!==t);u=!0);}catch(e){l=!0,i=e}finally{try{if(!u&&null!=n.return&&(a=n.return(),Object(a)!==a))return}finally{if(l)throw i}}return c}}(e,t)||function(e,t){if(e){if("string"==typeof e)return C(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if("Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return C(e,t)}}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function C(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}x.IS_WEIXIN,x.IS_MINA;var E=function(e,t,n,r){return new(n||(n=Promise))((function(i,o){function a(e){try{u(r.next(e))}catch(e){o(e)}}function c(e){try{u(r.throw(e))}catch(e){o(e)}}function u(e){e.done?i(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(a,c)}u((r=r.apply(e,t||[])).next())}))},q="mp"===c.e.ENV?{IS_PCWEIXIN:!1,IS_WEIXIN:!1,IS_MINA:!1,IS_ZXG:!1,IS_PC:!1}:Object(u.detect)().env,A=(q.IS_PCWEIXIN,q.IS_WEIXIN,q.IS_MINA,q.IS_ZXG),T=q.IS_PC,N=n("85b1"),P=function(e,t,n,r){return new(n||(n=Promise))((function(i,o){function a(e){try{u(r.next(e))}catch(e){o(e)}}function c(e){try{u(r.throw(e))}catch(e){o(e)}}function u(e){e.done?i(e.value):function(e){return e instanceof n?e:new n((function(t){t(e)}))}(e.value).then(a,c)}u((r=r.apply(e,t||[])).next())}))},B="mp"===c.e.ENV?{IS_PCWEIXIN:!1,IS_ZXG:!1,IS_QUICK_APP:!1,IS_WEIXIN:!1,IS_MINA:!1,IS_ZXG_PC:!1}:Object(u.detect)().env,L=B.IS_PCWEIXIN,R=B.IS_ZXG,D=B.IS_QUICK_APP,M=(B.IS_WEIXIN,B.IS_MINA,B.IS_ZXG_PC),X="mp"===c.e.ENV?{IS_WEIXIN:!1,IS_MINA:!1}:Object(u.detect)().env;function z(e,t){var n=function(e){var t=Object(a.inject)("skin"),n=Object(a.ref)(!1),r=Object(a.ref)({type:p.b.APPLY,title:"",brokerList:[],rightShow:p.c.CHECK}),i=Object(a.ref)({helperSheet:!1,rightsSheet:!1,actionSheet:!1,subscribeSheet:!1}),u=Object(a.ref)(!1),l=Object(a.ref)(R||D),s=Object(a.computed)((function(){var t="//st.gtimg.com/image/apply/qrcode",r="".concat(t,"/ojt18p00gf162.png");return L?n.value?"".concat(t,"/pc_subscribed.png"):"".concat(t,"/pc_no_subscribed.png"):M?"https://st.gtimg.com/design/3bf3a041e90b40a7274edbccacf17b9c.png":e.qrCode?e.qrCode:r}));function d(){return P(this,void 0,void 0,o.a.mark((function e(){var t;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:e.next=15;break;case 6:e.t0=e.sent;case 7:t=e.t0,n.value=t,e.next=15;break;case 11:e.prev=11,e.t1=e.catch(1),n.value=!0;case 15:case"end":return e.stop()}}),e,null,[[1,11]])})))}var f=Object(N.a)((function(e){var t,n;(null===(t=null==e?void 0:e.target)||void 0===t?void 0:t.scrollTop)>353&&(u.value=!0),(null===(n=null==e?void 0:e.target)||void 0===n?void 0:n.scrollTop)<307&&(u.value=!1)}),10,{leading:!0});return"mp"===c.e.ENV&&(c.e.report("trade.apply.homepage.first"),wx&&wx.onAppRoute((function(){i.value.actionSheet=!1,i.value.helperSheet=!1,i.value.rightsSheet=!1}))),{skin:t,isSubscribed:n,actSheetCfg:r,showStatus:i,isHideHelperEntry:l,qrcodeUrl:s,getSubscribedStatus:d,showHoverButton:u,helperClick:function(e){i.value.helperSheet=!0,c.e.report("yy.trade_newpage.helperSheet"),1==e&&c.e.report("trade.apply.right_top_arrow_helper_click")},onWzqVisibilitychange:function(){return P(this,void 0,void 0,o.a.mark((function e(){return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!document||"visible"!==document.visibilityState){e.next=4;break}return e.next=3,d();case 3:n.value&&!L&&(i.value.subscribeSheet=!1);case 4:case"end":return e.stop()}}),e)})))},windowScrollHandler:f}}(e),r=n.skin,i=n.actSheetCfg,l=n.showStatus,s=n.isHideHelperEntry,d=n.qrcodeUrl,f=n.getSubscribedStatus,h=n.showHoverButton,v=n.helperClick,g=n.windowScrollHandler,b=(n.onWzqVisibilitychange,function(e,t,n){var r=Object(a.ref)(e.defaultBrokerCode),i=j().storeShelvesCardHqConfig,l=Object(a.computed)((function(){var t;return!(null===(t=e.applyList)||void 0===t||!t.find((function(e){return e.code==r.value})))})),s=Object(a.computed)((function(){return(l.value?"继续开户":f.value.btnText)||"马上开户"})),d=Object(a.ref)([]),f=Object(a.computed)((function(){return d.value.find((function(e){return e.code==r.value}))||{}})),h=Object(a.computed)((function(){var e="mp"===c.e.ENV?{IS_WEIXIN:!1,IS_MINA:!1}:Object(u.detect)().env,t=e.IS_WEIXIN,n=e.IS_MINA;return t&&!n&&!1}));function v(t){var n,r;return(null===(r=null===(n=e.mainBindList)||void 0===n?void 0:n.findIndex)||void 0===r?void 0:r.call(n,(function(e){return e.code===t})))>=0}function g(){if(n.showStatus.value.subscribeSheet=!0,n.qrcodeUrl.value){var e=O(/([\d\w-_]+)\.(png|jpe?g)/gi.exec(n.qrcodeUrl.value),2)[1];e&&c.e.report("trade.apply.homepage.qrcode_show",{file_name:e}),Object(S.e)(c.e.getSession(p.e)||"",c.e.getSession(p.f)||"")}}function b(){var t;return E(this,void 0,void 0,o.a.mark((function n(){var r;return o.a.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,null===(t=null==e?void 0:e.apiSets)||void 0===t?void 0:t.getPrivacyState(f.value.code);case 2:return r=n.sent,n.abrupt("return",!r);case 4:case"end":return n.stop()}}),n)})))}return Object(a.watch)((function(){return l.value}),(function(e){e&&c.e.report("trade.apply.homepage.continue.show")}),{immediate:!0}),{curBrokerCode:r,hasEnteredOpenProcess:l,openBtnText:s,applyDealerListNew:d,curBrokerItem:f,isShowMultiEntry:!1,setCurBrokerCode:function(){r.value=e.defaultBrokerCode,c.e.report("trade.apply.homepage.default_show",{dealer_code:r.value,dealer_code_backend:e.dealerCodeBackend,dealer_switch_scene:e.dealerSwitchScene})},goToApplyRecords:function(){c.e.report("trade.apply.homepage.applyrecords"),_.a.routeTo({name:"AccountApplyRecords"})},checkIsOpened:v,jumpToDealerGuide:function(){T?g():t("jumpToDealerGuide")},showActionSheet:function(t){if(t)if(t===p.b.BIND)c.e.report("trade.apply.homepage.bind_button_click"),n.actSheetCfg.value={type:t,title:"选择证券服务方",brokerList:e.bindBrokerList,rightShow:p.c.BUTTON},n.showStatus.value.actionSheet=!0;else if(t===p.b.SELECT){if(f.value.disableSwitch)return;c.e.report("trade.apply.homepage.supplier"),n.actSheetCfg.value={type:p.b.APPLY,title:"选择证券服务方",brokerList:e.applyBrokerList,rightShow:p.c.BUTTON},d.value.forEach((function(e){c.e.report("trade.apply.homepage.apply_select_sheet.".concat(e.code,".show"))})),e.applyBrokerList.length>1&&(n.showStatus.value.actionSheet=!0)}},isPrivacyNeed:b,dealerAction:function(a,u){var s,d;return E(this,void 0,void 0,o.a.mark((function h(){var m;return o.a.wrap((function(o){for(;;)switch(o.prev=o.next){case 0:if(n.showStatus.value.actionSheet=!1,n.showStatus.value.rightsSheet=!1,m=a.broker||r.value,(null==a?void 0:a.type)!==p.b.APPLY){o.next=21;break}i(m),r.value=m;try{c.e.report("trade.apply.homepage.openaccount",{dealer_code:m,is_gz:n.isSubscribed.value?"1":"0",type:(null==a?void 0:a.statType)||""},{syncMonitor:!0}),c.e.setSession(p.a,r.value),l.value&&c.e.report("trade.apply.homepage.openaccount_continue",{dealer_code:m,hasAccount:v(m),account_step:((null===(s=e.applyList)||void 0===s?void 0:s.find((function(e){return e.code===m})))||{}).apply_step},{syncMonitor:!0}),1==u&&null!==(d=n.showHoverButton)&&void 0!==d&&d.value&&c.e.report("trade.apply.homepage.openaccount_hover")}catch(e){}if(!T){o.next=10;break}return g(),o.abrupt("return");case 10:if(o.t0=A,!o.t0){o.next=15;break}return o.next=14,b();case 14:o.t0=o.sent;case 15:if(!o.t0){o.next=18;break}return t("showPrivacy",a.broker.toString()),o.abrupt("return");case 18:return Reflect.set(a,"tradeActTemp",f.value.tradeActTemp),t("toApply",m.toString(),a),o.abrupt("return");case 21:if((null==a?void 0:a.type)!==p.b.BIND){o.next=24;break}return t("toBind",a.broker.toString()),o.abrupt("return");case 24:case"end":return o.stop()}}),h)})))},wzqZj:h}}(e,t,n)),m=b.curBrokerCode,w=b.hasEnteredOpenProcess,I=b.openBtnText,k=b.applyDealerListNew,x=b.curBrokerItem,C=b.isShowMultiEntry,q=b.setCurBrokerCode,B=b.goToApplyRecords,X=b.jumpToDealerGuide,z=b.showActionSheet,H=b.dealerAction,Z=b.wzqZj,G=y(e,0,b),W=G.headShow,U=G.rightsReadyFlag,V=G.rightsCounts,Q=G.oemIpShow,F=G.isShowDetail,K=G.actChannelProvider,Y=G.hasDetailRights,$=G.detailInfo,J=G.dealerRightsSheetTitle,ee=G.setDefaultConfig,te=G.getWujiConfig,ne=G.watchRouteQuery,re=G.rightsClick,ie=j(),oe=ie.pageVersion,ae=ie.initShelves;"mp"===c.e.ENV&&wx.onAppRoute((function(){l.value.actionSheet=!1,l.value.helperSheet=!1,l.value.rightsSheet=!1})),f();var ce=!0;return Object(a.watch)((function(){return m.value}),(function(e){e&&ce&&(Object(a.nextTick)((function(){ae({broker:m})})),ce=!1)}),{immediate:!0}),Object(a.watch)((function(){return e.flag}),(function(e){e&&(q(),ee(),te())}),{immediate:!0}),Object(a.watch)((function(){return e.routeQuery}),(function(e){ne(e)}),{immediate:!0,deep:!0}),Object(a.watch)((function(){return l.value}),(function(e){"mp"!==c.e.ENV&&(Object.values(e).some((function(e){return e}))?document.body.style.overflow="hidden":document.body.style.overflow="scroll")}),{immediate:!0,deep:!0}),Object(a.onMounted)((function(){e.apiSets.reportH5MediaCompatibility&&e.apiSets.reportH5MediaCompatibility(),window&&window.addEventListener("scroll",g,!0)})),Object(a.onBeforeUnmount)((function(){window&&window.removeEventListener("scroll",g,!0)})),{skin:r,actSheetCfg:i,showStatus:l,isHideHelperEntry:s,qrcodeUrl:d,getSubscribedStatus:f,showHoverButton:h,helperClick:v,dealerAction:H,curBrokerItem:x,curBrokerCode:m,showActionSheet:z,hasEnteredOpenProcess:w,openBtnText:I,applyDealerListNew:k,isShowMultiEntry:C,goToApplyRecords:B,jumpToDealerGuide:X,headShow:W,rightsReadyFlag:U,rightsCounts:V,isShowDetail:F,detailInfo:$,oemIpShow:Q,actChannelProvider:K,hasDetailRights:Y,dealerRightsSheetTitle:J,rightsClick:re,pageVersion:oe,BIZ_TYPE:p.b,wzqZj:Z}}X.IS_WEIXIN,X.IS_MINA},f153:function(e,t,n){t.a={defaultBrokerCode:{type:[String,Number],default:""},applyBrokerList:{type:Array,default:function(){return[]}},bindBrokerList:{type:Array,default:function(){return[]}},mainBindList:{type:Array,default:function(){return[]}},applyList:{type:Array,default:function(){return[]}},qrCode:{type:String,default:""},apiSets:{type:Object,default:function(){return{}}},routeQuery:{type:Object,default:function(){return{}}},flag:{type:Boolean,default:!0},dealerCodeBackend:{type:String,default:""},dealerSwitchScene:{type:String,default:""}}},f36f:function(e,t,n){var r=n("6c10");n.n(r).a}}]);
},{isPage:false,isComponent:false,currentFile:'pages/noaccount/st-openaccount-home/common/vendor.js'});$gwx3_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_0 || [];
function gz$gwx3_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isDataFetched']])
Z([[2,'==='],[[7],[3,'showType']],[[6],[[7],[3,'ABTestMap']],[3,'article']]])
Z([3,'__l'])
Z([[7],[3,'market']])
Z([[7],[3,'scode']])
Z([[7],[3,'status']])
Z([3,'42d9939a-1'])
Z([[2,'==='],[[7],[3,'showType']],[[6],[[7],[3,'ABTestMap']],[3,'trade']]])
Z([[7],[3,'isSupportBrokerPlugin']])
Z(z[2])
Z([3,'42d9939a-2'])
Z(z[2])
Z([[7],[3,'pageHide']])
Z([3,'42d9939a-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_0=true;
var x=['./pages/noaccount/OpenAccount/OpenTransferPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'open-transfer-page-b',['bind:__l',2,'market',1,'scode',2,'userOpenSubStatus',3,'vueId',4],[],e,s,gg)
_(xC,oD)
}
else{xC.wxVkey=2
var fE=_v()
_(xC,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,8,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'broker-plugin',['bind:__l',9,'vueId',1],[],e,s,gg)
_(cF,hG)
}
else{cF.wxVkey=2
var oH=_mz(z,'trade-page',['bind:__l',11,'pageHide',1,'vueId',2],[],e,s,gg)
_(cF,oH)
}
cF.wxXCkey=1
cF.wxXCkey=3
cF.wxXCkey=3
}
fE.wxXCkey=1
fE.wxXCkey=3
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_0";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/OpenAccount/OpenTransferPage.wxml'] = [$gwx3_XC_0, './pages/noaccount/OpenAccount/OpenTransferPage.wxml'];else __wxAppCode__['pages/noaccount/OpenAccount/OpenTransferPage.wxml'] = $gwx3_XC_0( './pages/noaccount/OpenAccount/OpenTransferPage.wxml' );
	;__wxRoute = "pages/noaccount/OpenAccount/OpenTransferPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/OpenAccount/OpenTransferPage.js";define("pages/noaccount/OpenAccount/OpenTransferPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/noaccount/OpenAccount/OpenTransferPage"],{"3ef0":function(e,t,n){var o=n("b652");n.n(o).a},"77e4":function(e,t,n){var o=n("a34a"),r=n.n(o),a=n("ed09"),c=n("1c82"),i=n("5ee3"),u=n("653b"),l=n("5fb0"),s=n.n(l),p=n("9051"),f=n("ad3c"),b=n("4ef0"),v=n("37b6"),d=n("8e0a");function O(e){return(O="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function m(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,o)}return n}function h(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==O(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t||"default");if("object"!==O(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===O(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function g(e,t,n,o,r,a,c){try{var i=e[a](c),u=i.value}catch(e){return void n(e)}i.done?t(u):Promise.resolve(u).then(o,r)}function E(e){return function(){var t=this,n=arguments;return new Promise((function(o,r){var a=e.apply(t,n);function c(e){g(a,o,r,c,i,"next",e)}function i(e){g(a,o,r,c,i,"throw",e)}c(void 0)}))}}var P=getApp().globalData,y=i.a.toApply,S=i.a.toBind,w=i.a.navigateToTrade,j={components:{BindAccount:function(){n.e("pages/apply/bindAccount").then(function(){return resolve(n("505a"))}.bind(null,n)).catch(n.oe)},CustomModal:function(){n.e("pages/apply/components/CustomModal").then(function(){return resolve(n("565e"))}.bind(null,n)).catch(n.oe)},NoAccount:function(){Promise.all([n.e("/pages/noaccount/st-openaccount-home/common/vendor"),n.e("common/vendor"),n.e("/pages/noaccount/st-openaccount-home/src/pages/lite")]).then(function(){return resolve(n("4cfd"))}.bind(null,n)).catch(n.oe)}},onShow:function(){this.isPageVisible=!0},onHide:function(){this.isPageVisible=!1},onPageShow:function(){this.isPageVisible=!0,Object(d.querySubscribedByuserinfo)()},onPageHide:function(){this.isPageVisible=!1},setup:function(){var e=Object(a.ref)({IS_MP:!0}),t=Object(c.a)(),n=t.updateBrokerList,o=t.applyList,i=t.bindList,l=t.defaultBroker,O=Object(u.default)(),g=O.isEmbeddedMpEnable,j=O.hasBind,B=Object(a.ref)(!1);Object(d.querySubscribedByuserinfo)();var T=Object(a.ref)({}),N=o,D=i,_=Object(a.ref)(""),A=Object(a.ref)(!1),I=Object(a.ref)("white"),R=Object(a.ref)(!1),k=Object(a.ref)({isShow:!1,title:"",content:"",showCancelButton:!1,onCancel:function(){},onConfirm:function(){}}),C=Object(a.ref)(!1),x=Object(a.computed)((function(){return A.value?C.value?v.b.ERROR:"":v.b.LOADING}));Object(a.watch)((function(){return A.value}),(function(e){e&&(U(),L())}),{immediate:!0}),Object(a.watch)((function(){return B.value}),(function(e,t){e&&!t&&(P.setSkin((function(e){I.value="black"===e?"black":"white"})),F().then(U).catch((function(){})),L())})),Object(a.onMounted)((function(){var e,t,n=null===(e=__wxConfig)||void 0===e||null===(t=e.tabBar)||void 0===t?void 0:t.custom;R.value=n&&Object(f.a)(Object(b.a)().path),P.isGetFreshSkin=!1,P.setSkin((function(e){I.value="black"===e?"black":"white"}))})),Object(a.provide)("curBrokerCode",_),Object(a.provide)("skin",I),Object(a.provide)("stockBridge",p.e),F().catch((function(){}));var M=!1;function L(){if(A.value){if(j.value)P.stat.page("/apply/hasaccount");else{P.stat.page("/apply/index"),P.mpReporter.reportEvent("MONITOR-PAGE-APPLY-INDEX");try{if(!M&&getApp().globalData.__tradeTabTime){var e=Date.now()-getApp().globalData.__tradeTabTime;P.mpReporter.reportTime("PAGE-APPLY-INDEX-OPEN-TIME",e),M=!0}}catch(e){}}P.stat.click("trade.trade.xcx_hstrade")}}function U(){if(!Object(f.a)(Object(b.a)().path)){var e=j.value?"券商管理":"开通股票账户";wx.setNavigationBarTitle({title:e})}}function F(){return Y.apply(this,arguments)}function Y(){return(Y=E(r.a.mark((function e(){var t,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,C.value=!1,o=(null===(t=Object(b.a)().query)||void 0===t?void 0:t.broker)||"",e.next=5,[new Promise((function(e,t){s.a.get(!0,(function(t){T.value=t,e()}),t)})),n({activityBroker:o})];case 5:return e.next=7,n({activityBroker:o});case 7:_.value=l.value,e.next=14;break;case 10:throw e.prev=10,e.t0=e.catch(0),C.value=!0,e.t0;case 14:return e.prev=14,A.value=!0,e.finish(14);case 17:q();case 18:case"end":return e.stop()}}),e,null,[[0,10,14,17]])})))).apply(this,arguments)}function X(e){var t=g(e);return t||wx.showModal({content:"小程序暂不支持该券商交易",showCancel:!1}),t}function V(e,t){w({name:e,dealercode:t}).catch((function(e){var t=e.retmsg;wx.showModal({content:t||"系统繁忙 请稍后再试",showCancel:!1})}))}function q(){try{var e=Object(u.default)(),t=e.multiBrokerRes,n=e.isTradeEnable,o=JSON.stringify({info:t.value,trade_enable:n.value}),r=encodeURIComponent(o);N.value.length||P.mpReporter.reportEvent("MONITOR-APPLY-INDEX-DEALERLIST-EMPTY",{ext1:_.value,ext2:r}),D.value.length||P.mpReporter.reportEvent("MONITOR-APPLY-INDEX-BINDLIST-EMPTY",{ext1:_.value,ext2:r}),_.value?P.mpReporter.reportEvent("MONITOR-APPLY-INDEX-DEALER-BROW",{ext1:_.value}):P.mpReporter.reportEvent("MONITOR-APPLY-INDEX-BROKER-EMPTY",{ext1:r})}catch(e){}}return Object(a.onBeforeMount)(E(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:I.value=wx.getStorageSync("user/skin");case 1:case"end":return e.stop()}}),e)})))),Object(a.onBeforeUnmount)((function(){wx.offAppHide()})),{isPageVisible:B,userinfo:T,isFetch:A,applyBrokerList:N,bindBrokerList:D,curBrokerCode:_,skin:I,toSelect:function(e){e&&(_.value=e)},toApply:function(e){X(e)&&y({dealerCode:e})},toBind:function(e){X(e)&&S(e)},toManage:function(e){X(e)&&V("AccountDetail",e)},toEnter:function(e){X(e)&&V("AssetIndex",e)},toSwitch:function(e){X(e)&&V("AccountSwitching",e)},judgeOpenMp:X,modalOption:k,showModal:function(e){k.value=function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?m(Object(n),!0).forEach((function(t){h(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):m(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}({isShow:!0,onCancel:function(){},onConfirm:function(){}},e)},hasBind:j,platForm:e,showCustomNavbar:R,pageStatus:x,onErrorRetry:function(){A.value=!1,F().catch((function(){}))}}}},B=(n("a6ec"),n("2877")),T=Object(B.a)(j,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){t.stopPropagation(),e.modalOption.isShow=!1,e.modalOption.onCancel()},e.e1=function(t){t.stopPropagation(),e.modalOption.isShow=!1,e.modalOption.onConfirm()})}),[],!1,null,"35671cb8",null);t.a=T.exports},a6ec:function(e,t,n){var o=n("e533");n.n(o).a},b652:function(e,t,n){},bcd2:function(e,t,n){n.r(t);var o=n("4388"),r=n("77e4"),a=n("ed09"),c=n("58e0"),i=n("653b"),u=n("f708"),l=n("5fb0"),s=n.n(l),p=n("d3bc"),f={article:"article",trade:"trade"},b={components:{OpenTransferPageB:function(){n.e("pages/noaccount/OpenAccount/OpenTransferPageB").then(function(){return resolve(n("a56e"))}.bind(null,n)).catch(n.oe)},TradePage:r.a,BrokerPlugin:function(){Promise.all([n.e("common/vendor"),n.e("components/brokerPlugin")]).then(function(){return resolve(n("2e26"))}.bind(null,n)).catch(n.oe)}},props:{pageHide:{type:Boolean,required:!0},scode:{type:String,default:""},market:{type:String,default:""},statData:{type:String,default:""}},setup:function(e){var t=Object(a.ref)(f.article),n=Object(a.ref)(""),r=Object(i.default)(),l=r.isDataFetched,b=r.highestPriorityDealer,v=void 0===b?{}:b,d=r.hasBind,O=r.isBrokerPluginEnable,m=Object(a.computed)((function(){return O(v.value.code)&&(!!(v.value.userstateFront&c.USERSTATE_PID.BIND_ACTIVE)||!(v.value.userstateFront&c.USERSTATE_PID.EXTERNAL_CHANNEL_APPLY)&&(!!(v.value.userstateFront&c.USERSTATE_PID.VERIFYING)||!!(v.value.userstateFront&c.USERSTATE_PID.FAILED)))})),h=function(){var e,t;return(null===(e=getApp().globalData.detect)||void 0===e||null===(t=e.env)||void 0===t?void 0:t.IS_PCWEIXIN)||Object(u.a)()};return h()?t.value=f.article:Object(a.watch)((function(){return r.isTradeEnable.value}),(function(e){e&&(t.value=f.trade)}),{immediate:!0}),Object(a.watch)((function(){return l.value}),(function(t){var a;t&&(m.value&&r.isTradeEnable.value&&!h()?n.value=o.a.SUBSCRIBED_OPENED:s.a.get(!0,(function(e){var t="1"===e.subscribe;t||d.value?t&&!d.value?n.value=o.a.SUBSCRIBED_NO_OPEN:!t&&d.value?n.value=o.a.NO_SUBSCRIBE_OPENED:n.value=o.a.SUBSCRIBED_OPENED:n.value=o.a.NO_SUBSCRIBE_NO_OPEN}),(function(){n.value=d.value?o.a.NO_SUBSCRIBE_OPENED:o.a.NO_SUBSCRIBE_NO_OPEN}),!0),1019==(a=wx.getEnterOptionsSync().scene)&&!r.isTradeEnable.value&&p.mpReporter.reportEvent("trade-disable-from-9box"),1043==a&&!r.isTradeEnable.value&&"OyT00p000f063"===e.statData&&p.mpReporter.reportEvent("trade-disable-from-msg"))}),{immediate:!0}),Object(a.watch)((function(){return n.value}),(function(t){[o.a.NO_SUBSCRIBE_NO_OPEN,o.a.SUBSCRIBED_NO_OPEN].includes(t)&&"OyT00p000f063"===e.statData&&wx.switchTab({url:"/pages/index/index"})}),{immediate:!0}),{ABTestMap:f,showType:t,isSupportBrokerPlugin:m,isDataFetched:l,highestPriorityDealer:v,hasBind:d,status:n}}},v=(n("3ef0"),n("2877")),d=Object(v.a)(b,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);t.default=d.exports},e533:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/noaccount/OpenAccount/OpenTransferPage-create-component",{"pages/noaccount/OpenAccount/OpenTransferPage-create-component":function(e,t,n){n("543d").createComponent(n("bcd2"))}},[["pages/noaccount/OpenAccount/OpenTransferPage-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/OpenAccount/OpenTransferPage.js'});require("pages/noaccount/OpenAccount/OpenTransferPage.js");$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
Z([3,'__l'])
Z(z[0])
Z([3,'3674cdc0-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./pages/noaccount/OpenAccount/OpenTransferPageB.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
var lK=_mz(z,'zxg-webview',['bind:__l',1,'src',1,'vueId',2],[],e,s,gg)
_(oJ,lK)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/OpenAccount/OpenTransferPageB.wxml'] = [$gwx3_XC_1, './pages/noaccount/OpenAccount/OpenTransferPageB.wxml'];else __wxAppCode__['pages/noaccount/OpenAccount/OpenTransferPageB.wxml'] = $gwx3_XC_1( './pages/noaccount/OpenAccount/OpenTransferPageB.wxml' );
	;__wxRoute = "pages/noaccount/OpenAccount/OpenTransferPageB";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/OpenAccount/OpenTransferPageB.js";define("pages/noaccount/OpenAccount/OpenTransferPageB.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/noaccount/OpenAccount/OpenTransferPageB"],{a56e:function(t,e,n){n.r(e);var o=n("4388");function c(t){return(c="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function a(t,e,n){return(e=function(t){var e=function(t,e){if("object"!==c(t)||null===t)return t;var n=t[Symbol.toPrimitive];if(void 0!==n){var o=n.call(t,e||"default");if("object"!==c(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===e?String:Number)(t)}(t,"string");return"symbol"===c(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}var r={components:{zxgWebview:function(){Promise.all([n.e("common/vendor"),n.e("components/webView")]).then(function(){return resolve(n("1e36"))}.bind(null,n)).catch(n.oe)}},props:{userOpenSubStatus:{type:String,default:""},scode:{type:String,default:""},market:{type:String,default:""}},computed:{url:function(){var t;return this.userOpenSubStatus?(a(t={},o.a.NO_SUBSCRIBE_NO_OPEN,"https://zqact04.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=Ouh79p00ry033&wzq_code=".concat(this.scode,"&wzq_market=").concat(this.market)),a(t,o.a.SUBSCRIBED_NO_OPEN,"https://zqact04.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=Osg10p00ry033&wzq_code=".concat(this.scode,"&wzq_market=").concat(this.market)),a(t,o.a.NO_SUBSCRIBE_OPENED,"https://zqact04.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=Ods85p00ry033&wzq_code=".concat(this.scode,"&wzq_market=").concat(this.market)),a(t,o.a.SUBSCRIBED_OPENED,"https://zqact04.tenpay.com/activity/page/fitXcxQrcode/#/index?stat=Ody69p00ry033&wzq_code=".concat(this.scode,"&wzq_market=").concat(this.market)),t)[this.userOpenSubStatus]:""}}},i=n("2877"),u=Object(i.a)(r,(function(){this.$createElement;this._self._c}),[],!1,null,null,null);e.default=u.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/noaccount/OpenAccount/OpenTransferPageB-create-component",{"pages/noaccount/OpenAccount/OpenTransferPageB-create-component":function(t,e,n){n("543d").createComponent(n("a56e"))}},[["pages/noaccount/OpenAccount/OpenTransferPageB-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/OpenAccount/OpenTransferPageB.js'});require("pages/noaccount/OpenAccount/OpenTransferPageB.js");$gwx3_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_2 || [];
function gz$gwx3_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[1,'trade-page-container']],[1,'data-v-35671cb8']],[[2,'+'],[1,'skin-'],[[7],[3,'skin']]]],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'showCustomNavbar']],[1,'custom-navbar'],[1,'']]]]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'skin']],[1,'black']],[1,'dark'],[1,'light']])
Z([3,'__l'])
Z([3,'data-v-35671cb8'])
Z([3,'f868e340-1'])
Z([[7],[3,'pageStatus']])
Z(z[2])
Z([3,'__e'])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z(z[5])
Z([3,'f868e340-2'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFetch']],[[2,'!'],[[7],[3,'hasBind']]]],[[7],[3,'curBrokerCode']]])
Z([[7],[3,'applyBrokerList']])
Z([[7],[3,'bindBrokerList']])
Z(z[2])
Z(z[7])
Z(z[7])
Z(z[3])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^toApply']],[[4],[[5],[[4],[[5],[1,'toApply']]]]]]]],[[4],[[5],[[5],[1,'^toBind']],[[4],[[5],[[4],[[5],[1,'toBind']]]]]]]]])
Z([[7],[3,'curBrokerCode']])
Z([[7],[3,'platForm']])
Z([[7],[3,'userinfo']])
Z([3,'f868e340-3'])
Z([[2,'&&'],[[7],[3,'isFetch']],[[7],[3,'hasBind']]])
Z(z[13])
Z(z[14])
Z(z[2])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[3])
Z(z[20])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^toApply']],[[4],[[5],[[4],[[5],[1,'toApply']]]]]]]],[[4],[[5],[[5],[1,'^toBind']],[[4],[[5],[[4],[[5],[1,'toBind']]]]]]]],[[4],[[5],[[5],[1,'^toManage']],[[4],[[5],[[4],[[5],[1,'toManage']]]]]]]],[[4],[[5],[[5],[1,'^toEnter']],[[4],[[5],[[4],[[5],[1,'toEnter']]]]]]]],[[4],[[5],[[5],[1,'^toSwitch']],[[4],[[5],[[4],[[5],[1,'toSwitch']]]]]]]]])
Z(z[22])
Z([3,'f868e340-4'])
Z([[6],[[7],[3,'modalOption']],[3,'isShow']])
Z(z[2])
Z([3,'modal-container data-v-35671cb8'])
Z([3,'f868e340-5'])
Z([[4],[[5],[[5],[[5],[1,'title']],[1,'content']],[1,'btn-group']]])
Z([3,'btn-group border-top-1 data-v-35671cb8'])
Z([3,'btn-group'])
Z([[6],[[7],[3,'modalOption']],[3,'showCancelButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_2=true;
var x=['./pages/noaccount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_2_1()
var tM=_mz(z,'view',['class',0,'data-theme',1],[],e,s,gg)
var oR=_mz(z,'mp-privacy-dialog',['bind:__l',2,'class',1,'vueId',2],[],e,s,gg)
_(tM,oR)
var eN=_v()
_(tM,eN)
if(_oz(z,5,e,s,gg)){eN.wxVkey=1
var fS=_mz(z,'st-status',['bind:__l',6,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(eN,fS)
}
var bO=_v()
_(tM,bO)
if(_oz(z,12,e,s,gg)){bO.wxVkey=1
var cT=_mz(z,'no-account',['applyBrokerList',13,'bindBrokerList',1,'bind:__l',2,'bind:toApply',3,'bind:toBind',4,'class',5,'data-event-opts',6,'defaultBrokerCode',7,'platForm',8,'userinfo',9,'vueId',10],[],e,s,gg)
_(bO,cT)
}
var oP=_v()
_(tM,oP)
if(_oz(z,24,e,s,gg)){oP.wxVkey=1
var hU=_mz(z,'bind-account',['applyBrokerList',25,'bindBrokerList',1,'bind:__l',2,'bind:toApply',3,'bind:toBind',4,'bind:toEnter',5,'bind:toManage',6,'bind:toSwitch',7,'class',8,'curBrokerCode',9,'data-event-opts',10,'userinfo',11,'vueId',12],[],e,s,gg)
_(oP,hU)
}
var xQ=_v()
_(tM,xQ)
if(_oz(z,38,e,s,gg)){xQ.wxVkey=1
var oV=_mz(z,'custom-modal',['bind:__l',39,'class',1,'vueId',2,'vueSlots',3],[],e,s,gg)
var cW=_mz(z,'view',['class',43,'slot',1],[],e,s,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,45,e,s,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(oV,cW)
_(xQ,oV)
}
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
oP.wxXCkey=3
xQ.wxXCkey=1
xQ.wxXCkey=3
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_2";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/index.wxml'] = [$gwx3_XC_2, './pages/noaccount/index.wxml'];else __wxAppCode__['pages/noaccount/index.wxml'] = $gwx3_XC_2( './pages/noaccount/index.wxml' );
	;__wxRoute = "pages/noaccount/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/index.js";define("pages/noaccount/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/noaccount/index"],{"77e4":function(e,t,n){var o=n("a34a"),r=n.n(o),c=n("ed09"),a=n("1c82"),i=n("5ee3"),u=n("653b"),l=n("5fb0"),s=n.n(l),f=n("9051"),p=n("ad3c"),b=n("4ef0"),v=n("37b6"),d=n("8e0a");function m(e){return(m="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function O(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,o)}return n}function h(e,t,n){return(t=function(e){var t=function(e,t){if("object"!==m(e)||null===e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var o=n.call(e,t||"default");if("object"!==m(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"===m(t)?t:String(t)}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function g(e,t,n,o,r,c,a){try{var i=e[c](a),u=i.value}catch(e){return void n(e)}i.done?t(u):Promise.resolve(u).then(o,r)}function y(e){return function(){var t=this,n=arguments;return new Promise((function(o,r){var c=e.apply(t,n);function a(e){g(c,o,r,a,i,"next",e)}function i(e){g(c,o,r,a,i,"throw",e)}a(void 0)}))}}var w=getApp().globalData,j=i.a.toApply,P=i.a.toBind,E=i.a.navigateToTrade,S={components:{BindAccount:function(){n.e("pages/apply/bindAccount").then(function(){return resolve(n("505a"))}.bind(null,n)).catch(n.oe)},CustomModal:function(){n.e("pages/apply/components/CustomModal").then(function(){return resolve(n("565e"))}.bind(null,n)).catch(n.oe)},NoAccount:function(){Promise.all([n.e("/pages/noaccount/st-openaccount-home/common/vendor"),n.e("common/vendor"),n.e("/pages/noaccount/st-openaccount-home/src/pages/lite")]).then(function(){return resolve(n("4cfd"))}.bind(null,n)).catch(n.oe)}},onShow:function(){this.isPageVisible=!0},onHide:function(){this.isPageVisible=!1},onPageShow:function(){this.isPageVisible=!0,Object(d.querySubscribedByuserinfo)()},onPageHide:function(){this.isPageVisible=!1},setup:function(){var e=Object(c.ref)({IS_MP:!0}),t=Object(a.a)(),n=t.updateBrokerList,o=t.applyList,i=t.bindList,l=t.defaultBroker,m=Object(u.default)(),g=m.isEmbeddedMpEnable,S=m.hasBind,k=Object(c.ref)(!1);Object(d.querySubscribedByuserinfo)();var B=Object(c.ref)({}),x=o,A=i,R=Object(c.ref)(""),M=Object(c.ref)(!1),T=Object(c.ref)("white"),D=Object(c.ref)(!1),I=Object(c.ref)({isShow:!1,title:"",content:"",showCancelButton:!1,onCancel:function(){},onConfirm:function(){}}),N=Object(c.ref)(!1),C=Object(c.computed)((function(){return M.value?N.value?v.b.ERROR:"":v.b.LOADING}));Object(c.watch)((function(){return M.value}),(function(e){e&&(Y(),_())}),{immediate:!0}),Object(c.watch)((function(){return k.value}),(function(e,t){e&&!t&&(w.setSkin((function(e){T.value="black"===e?"black":"white"})),X().then(Y).catch((function(){})),_())})),Object(c.onMounted)((function(){var e,t,n=null===(e=__wxConfig)||void 0===e||null===(t=e.tabBar)||void 0===t?void 0:t.custom;D.value=n&&Object(p.a)(Object(b.a)().path),w.isGetFreshSkin=!1,w.setSkin((function(e){T.value="black"===e?"black":"white"}))})),Object(c.provide)("curBrokerCode",R),Object(c.provide)("skin",T),Object(c.provide)("stockBridge",f.e),X().catch((function(){}));var L=!1;function _(){if(M.value){if(S.value)w.stat.page("/apply/hasaccount");else{w.stat.page("/apply/index"),w.mpReporter.reportEvent("MONITOR-PAGE-APPLY-INDEX");try{if(!L&&getApp().globalData.__tradeTabTime){var e=Date.now()-getApp().globalData.__tradeTabTime;w.mpReporter.reportTime("PAGE-APPLY-INDEX-OPEN-TIME",e),L=!0}}catch(e){}}w.stat.click("trade.trade.xcx_hstrade")}}function Y(){if(!Object(p.a)(Object(b.a)().path)){var e=S.value?"券商管理":"开通股票账户";wx.setNavigationBarTitle({title:e})}}function X(){return V.apply(this,arguments)}function V(){return(V=y(r.a.mark((function e(){var t,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,N.value=!1,o=(null===(t=Object(b.a)().query)||void 0===t?void 0:t.broker)||"",e.next=5,[new Promise((function(e,t){s.a.get(!0,(function(t){B.value=t,e()}),t)})),n({activityBroker:o})];case 5:return e.next=7,n({activityBroker:o});case 7:R.value=l.value,e.next=14;break;case 10:throw e.prev=10,e.t0=e.catch(0),N.value=!0,e.t0;case 14:return e.prev=14,M.value=!0,e.finish(14);case 17:F();case 18:case"end":return e.stop()}}),e,null,[[0,10,14,17]])})))).apply(this,arguments)}function q(e){var t=g(e);return t||wx.showModal({content:"小程序暂不支持该券商交易",showCancel:!1}),t}function G(e,t){E({name:e,dealercode:t}).catch((function(e){var t=e.retmsg;wx.showModal({content:t||"系统繁忙 请稍后再试",showCancel:!1})}))}function F(){try{var e=Object(u.default)(),t=e.multiBrokerRes,n=e.isTradeEnable,o=JSON.stringify({info:t.value,trade_enable:n.value}),r=encodeURIComponent(o);x.value.length||w.mpReporter.reportEvent("MONITOR-APPLY-INDEX-DEALERLIST-EMPTY",{ext1:R.value,ext2:r}),A.value.length||w.mpReporter.reportEvent("MONITOR-APPLY-INDEX-BINDLIST-EMPTY",{ext1:R.value,ext2:r}),R.value?w.mpReporter.reportEvent("MONITOR-APPLY-INDEX-DEALER-BROW",{ext1:R.value}):w.mpReporter.reportEvent("MONITOR-APPLY-INDEX-BROKER-EMPTY",{ext1:r})}catch(e){}}return Object(c.onBeforeMount)(y(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:T.value=wx.getStorageSync("user/skin");case 1:case"end":return e.stop()}}),e)})))),Object(c.onBeforeUnmount)((function(){wx.offAppHide()})),{isPageVisible:k,userinfo:B,isFetch:M,applyBrokerList:x,bindBrokerList:A,curBrokerCode:R,skin:T,toSelect:function(e){e&&(R.value=e)},toApply:function(e){q(e)&&j({dealerCode:e})},toBind:function(e){q(e)&&P(e)},toManage:function(e){q(e)&&G("AccountDetail",e)},toEnter:function(e){q(e)&&G("AssetIndex",e)},toSwitch:function(e){q(e)&&G("AccountSwitching",e)},judgeOpenMp:q,modalOption:I,showModal:function(e){I.value=function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?O(Object(n),!0).forEach((function(t){h(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):O(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}({isShow:!0,onCancel:function(){},onConfirm:function(){}},e)},hasBind:S,platForm:e,showCustomNavbar:D,pageStatus:C,onErrorRetry:function(){M.value=!1,X().catch((function(){}))}}}},k=(n("a6ec"),n("2877")),B=Object(k.a)(S,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){t.stopPropagation(),e.modalOption.isShow=!1,e.modalOption.onCancel()},e.e1=function(t){t.stopPropagation(),e.modalOption.isShow=!1,e.modalOption.onConfirm()})}),[],!1,null,"35671cb8",null);t.a=B.exports},"7eac":function(e,t,n){n.r(t),function(e){var t=n("6cdc");n.n(t),n("66fd"),e(n("77e4").a)}.call(this,n("543d").createPage)},a6ec:function(e,t,n){var o=n("e533");n.n(o).a},e533:function(e,t,n){}},[["7eac","common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/noaccount/index.js'});require("pages/noaccount/index.js");$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'broker-choose _div data-v-0d5384b4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickEvent']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'curBrokerItem']],[3,'maintain']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'curBrokerItem']],[3,'disableSwitch']]],[[2,'>'],[[6],[[7],[3,'applyBrokerList']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var aZ=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,3,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,4,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(r,aZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'] = [$gwx3_XC_3, './pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'] = $gwx3_XC_3( './pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/components/BrokerChoose";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js";define("pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/components/BrokerChoose"],{"2d91":function(e,o,t){t.r(o);var n=t("ed09"),c={props:{curBrokerCode:{type:[String,Number],default:""},curBrokerItem:{type:Object,default:function(){return{}}},showStatus:{type:Object,default:function(){return{}}},applyBrokerList:{type:Array,default:function(){return[]}}},setup:function(e,o){var t=o.emit;return{clickEvent:function(){t("click")},stockBridge:Object(n.inject)("stockBridge",{}),isLite:!0}}},r=(t("b307"),t("2877")),s=Object(r.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"0d5384b4",null);o.default=s.exports},7191:function(e,o,t){},b307:function(e,o,t){var n=t("7191");t.n(n).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/components/BrokerChoose-create-component",{"/pages/noaccount/st-openaccount-home/src/components/BrokerChoose-create-component":function(e,o,t){t("543d").createComponent(t("2d91"))}},[["/pages/noaccount/st-openaccount-home/src/components/BrokerChoose-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js'});require("pages/noaccount/st-openaccount-home/src/components/BrokerChoose.js");$gwx3_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_4 || [];
function gz$gwx3_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'button-wrapper']],[1,'_div']],[1,'data-v-782f0aae']],[[2,'?:'],[[7],[3,'isZxg']],[1,'zxg-mode'],[1,'']]],[[2,'?:'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'NORMAL']]],[1,''],[1,'has-content']]],[[2,'?:'],[[7],[3,'isLite']],[1,'lite-mode'],[1,'']]],[[6],[[7],[3,'SOURCE_CLASS']],[[7],[3,'type']]]],[[2,'?:'],[[7],[3,'hideBindEnter']],[1,'without-login-btn'],[1,'']]],[[2,'?:'],[[7],[3,'isWZQZJ']],[1,'zjcf-mode'],[1,'']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'DETAIL']]],[[2,'!'],[[7],[3,'isWzq']]]],[[2,'!'],[[7],[3,'isZxg']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'DETAIL']]],[[2,'||'],[[7],[3,'isWzq']],[[7],[3,'isZxg']]]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'CHANNEL_PROVIDER']]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'GZNHG']]])
Z([[7],[3,'gznhgZxj']])
Z([[2,'||'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'DXRL']]],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'DXRL_STOCK']]]])
Z([3,'source-dxrl _div data-v-782f0aae'])
Z([[7],[3,'dxrlZxj']])
Z([[7],[3,'dxrlNewStockList']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'ZHAOSHANG_INCOME']]],[[7],[3,'isWzq']]])
Z([[2,'||'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'ZHAOSHANG_INCOME']]],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'XKLC']]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'HUALIN_INCOME']]],[[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'CPX']]]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'ZHONGJIN_INCOME']]])
Z([[2,'==='],[[7],[3,'type']],[[6],[[7],[3,'SOURCE_TYPE']],[3,'CONTINUE']]])
Z([[4],[[5],[[5],[[5],[[5],[1,'button-container']],[1,'_div']],[1,'data-v-782f0aae']],[[2,'?:'],[[7],[3,'ipShow']],[1,'ipline'],[1,'']]]])
Z([[7],[3,'ipShow']])
Z(z[16])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'oemIpShow']],[[7],[3,'popText']]],[[7],[3,'oemIpVisible']]])
Z([[2,'!'],[[7],[3,'hideBindEnter']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_4=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/OpenBtn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_4_1()
var o4=_n('view')
_rz(z,o4,'class',0,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,1,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,2,e,s,gg)){o6.wxVkey=1
}
else{o6.wxVkey=2
var c8=_v()
_(o6,c8)
if(_oz(z,3,e,s,gg)){c8.wxVkey=1
}
else{c8.wxVkey=2
var h9=_v()
_(c8,h9)
if(_oz(z,4,e,s,gg)){h9.wxVkey=1
var o0=_v()
_(h9,o0)
if(_oz(z,5,e,s,gg)){o0.wxVkey=1
}
o0.wxXCkey=1
}
else{h9.wxVkey=2
var cAB=_v()
_(h9,cAB)
if(_oz(z,6,e,s,gg)){cAB.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',7,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,8,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,9,e,s,gg)){aDB.wxVkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(cAB,oBB)
}
else{cAB.wxVkey=2
var tEB=_v()
_(cAB,tEB)
if(_oz(z,10,e,s,gg)){tEB.wxVkey=1
}
else{tEB.wxVkey=2
var eFB=_v()
_(tEB,eFB)
if(_oz(z,11,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_v()
_(eFB,bGB)
if(_oz(z,12,e,s,gg)){bGB.wxVkey=1
}
else{bGB.wxVkey=2
var oHB=_v()
_(bGB,oHB)
if(_oz(z,13,e,s,gg)){oHB.wxVkey=1
}
else{oHB.wxVkey=2
var xIB=_v()
_(oHB,xIB)
if(_oz(z,14,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
}
oHB.wxXCkey=1
}
bGB.wxXCkey=1
}
eFB.wxXCkey=1
}
tEB.wxXCkey=1
}
cAB.wxXCkey=1
}
h9.wxXCkey=1
}
c8.wxXCkey=1
}
var oJB=_n('view')
_rz(z,oJB,'class',15,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,16,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,17,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,18,e,s,gg)){hMB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
_(o4,oJB)
var f7=_v()
_(o4,f7)
if(_oz(z,19,e,s,gg)){f7.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
f7.wxXCkey=1
_(r,o4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_4";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/OpenBtn.wxml'] = [$gwx3_XC_4, './pages/noaccount/st-openaccount-home/src/components/OpenBtn.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/OpenBtn.wxml'] = $gwx3_XC_4( './pages/noaccount/st-openaccount-home/src/components/OpenBtn.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/components/OpenBtn";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/components/OpenBtn.js";define("pages/noaccount/st-openaccount-home/src/components/OpenBtn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/components/OpenBtn"],{"586f":function(e,t,n){var r=n("ba96"),o=n.n(r);o.a},ba96:function(e,t,n){},caf8:function(e,t,n){n.r(t);var r=n("a34a"),o=n.n(r),i=n("61a6"),a=n("0ee1"),c=n("fc2c");function s(e,t,n,r,o,i,a){try{var c=e[i](a),s=c.value}catch(e){return void n(e)}c.done?t(s):Promise.resolve(s).then(r,o)}function u(e){return function(){var t=this,n=arguments;return new Promise((function(r,o){var i=e.apply(t,n);function a(e){s(i,r,o,a,c,"next",e)}function c(e){s(i,r,o,a,c,"throw",e)}a(void 0)}))}}var h={NORMAL:"NORMAL",CONTINUE:"CONTINUE",ZHAOSHANG_INCOME:"ZHAOSHANG_INCOME",HUALIN_INCOME:"HUALIN_INCOME",ZHONGJIN_INCOME:"ZHONGJIN_INCOME",DETAIL:"DETAIL",XKLC:"XKLC",GZNHG:"GZNHG",DXRL:"DXRL",DXRL_STOCK:"DXRL_STOCK",COOSHE:"CHOOSE",CPX:"CPX",CHANNEL_PROVIDER:"CHANNEL_PROVIDER"},d={NORMAL:"",CONTINUE:"continue-open-actived",ZHAOSHANG_INCOME:"zhaoshang-income",HUALIN_INCOME:"hualin-income",ZHONGJIN_INCOME:"zhongjin-income",DETAIL:"show-detail-actived",XKLC:"show-xklc-actived",GZNHG:"show-gznhg-actived",DXRL:"show-dxrl-actived",DXRL_STOCK:"show-dxrl-actived with-stock",COOSHE:"show-choose-actived",CPX:"show-cpx-actived"},l={inject:{stockBridge:{default:null}},props:{routeQuery:{type:Object,default:function(){return{}}},curBrokerItem:{type:Object,required:!0},openBtnText:{type:String,default:"立即开户"},hasEnteredOpenProcess:{type:Boolean,required:!0},isShowDetail:{type:Boolean,required:!0},detailInfo:{type:Object,default:function(){return{detailCur:"",detailZdf:"",detailName:"",detailFiveZdf:""}}},isShowMultiEntry:{type:Boolean,required:!0},btnImg:{type:String,default:""},ipShow:{type:Boolean,default:!1},oemIpShow:{type:Boolean,default:!1},popText:{type:String,default:""},hasDetailRights:{type:Boolean,default:!0},actChannelProvider:{type:String,default:""},providerBenefitsImage:{type:Object,default:function(){return a.g}},hideBindEnter:{type:Boolean,default:!1}},data:function(){return{SOURCE_TYPE:h,SOURCE_CLASS:d,oemIpVisible:!0,curBrokerCode:null,gznhgZxj:"",dxrlZxj:"",dxrlNewStockList:"",channelProviderImg:a.g}},computed:{awardImage:function(){var e=this.actChannelProvider||"default";return this.providerBenefitsImage[e]},isWzq:function(){var e="mp"===this.stockBridge.ENV?{IS_WEIXIN:!1,IS_MINA:!1}:Object(c.detect)().env,t=e.IS_WEIXIN,n=e.IS_MINA;return t&&!n&&!1},isZxg:function(){return("mp"===this.stockBridge.ENV?{IS_ZXG:!1}:Object(c.detect)().env).IS_ZXG},isLite:function(){return!0},isWZQZJ:function(){return this.isWzq&&"12800"===String(this.curBrokerCode)},type:function(){return this.isLite?this.changeType():this.actChannelProvider?h.CHANNEL_PROVIDER:this.isShowDetail?h.DETAIL:("detail"!==this.routeQuery.from||this.hasDetailRights)&&this.routeQuery&&this.routeQuery.from&&h[this.routeQuery.from.toUpperCase()]?h[this.routeQuery.from.toUpperCase()]:this.changeType()}},watch:{type:{handler:function(e){e===h.GZNHG?this.getGznhgData():(e===h.DXRL||e===h.DXRL_STOCK)&&this.getDxrlData()},immediate:!0},curBrokerItem:{handler:function(e){this.curBrokerCode=e.code},immediate:!0}},methods:{changeType:function(){return(this.isWzq||this.isZxg||this.isLite)&&"10800"===this.curBrokerCode?h.ZHAOSHANG_INCOME:(this.isWzq||this.isLite)&&"10100"===this.curBrokerCode?h.HUALIN_INCOME:this.isWzq&&"12800"===this.curBrokerCode?h.ZHONGJIN_INCOME:this.hasEnteredOpenProcess?h.CONTINUE:h.NORMAL},selectDealer:function(){this.$emit("selectDealer")},goToApplyRecords:function(){this.$emit("goToApplyRecords")},goToBind:function(){this.$emit("goToBind")},getGznhgData:function(){var e=this;return u(o.a.mark((function t(){var n,r;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(i.d)();case 3:n=t.sent,r=n.data,e.gznhgZxj=r&&r.highLight&&r.highLight.zxj,e.gznhgZxj||(e.routeQuery.from=""),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),e.routeQuery.from="";case 12:case"end":return t.stop()}}),t,null,[[0,9]])})))()},getDxrlData:function(){var e=this;return u(o.a.mark((function t(){var n,r,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(i.a)();case 3:n=t.sent,r=n.data,e.dxrlZxj=r&&r.summary&&r.summary.avgProfit,e.type===h.DXRL_STOCK&&(a=r.sgrq.length>0?r.sgrq:r.jjfx,Array.isArray(a)&&(e.dxrlNewStockList=a.slice(0,3).map((function(e){return e.name||""})).join("、"))),e.dxrlZxj||(e.routeQuery.from=""),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(0),e.routeQuery.from="";case 13:case"end":return t.stop()}}),t,null,[[0,10]])})))()}}},p=(n("586f"),n("2877")),f=Object(p.a)(l,(function(){var e=this,t=(e.$createElement,e._self._c,e.type!==e.SOURCE_TYPE.DETAIL||e.isWzq||e.isZxg?null:e.detailInfo.detailFiveZdf.toFixed(2)),n=e.type===e.SOURCE_TYPE.DETAIL&&(e.isWzq||e.isZxg)?e.detailInfo.detailFiveZdf.toFixed(2):null,r=e.__get_style([e.btnImg?{backgroundImage:"url("+e.btnImg+")"}:""]);e._isMounted||(e.e0=function(t){e.oemIpVisible=!1}),e.$mp.data=Object.assign({},{$root:{g0:t,g1:n,s0:r}})}),[],!1,null,"782f0aae",null);t.default=f.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/components/OpenBtn-create-component",{"/pages/noaccount/st-openaccount-home/src/components/OpenBtn-create-component":function(e,t,n){n("543d").createComponent(n("caf8"))}},[["/pages/noaccount/st-openaccount-home/src/components/OpenBtn-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/components/OpenBtn.js'});require("pages/noaccount/st-openaccount-home/src/components/OpenBtn.js");$gwx3_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_5 || [];
function gz$gwx3_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'stockBridge']],[3,'ENV']],[1,'mp']],[[7],[3,'qrcodeUrl']]])
Z([3,'__l'])
Z([3,'data-v-1ea2c8f4'])
Z([1,true])
Z(z[3])
Z([[7],[3,'subscribePopupShow']])
Z([3,'f07562b6-1'])
Z([[4],[[5],[1,'default']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_5=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/SubscribePopup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_5_1()
var cOB=_v()
_(r,cOB)
if(_oz(z,0,e,s,gg)){cOB.wxVkey=1
var oPB=_mz(z,'pop-up',['bind:__l',1,'class',1,'mask',2,'maskClosable',3,'show',4,'vueId',5,'vueSlots',6],[],e,s,gg)
_(cOB,oPB)
}
cOB.wxXCkey=1
cOB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_5";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/SubscribePopup.wxml'] = [$gwx3_XC_5, './pages/noaccount/st-openaccount-home/src/components/SubscribePopup.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/SubscribePopup.wxml'] = $gwx3_XC_5( './pages/noaccount/st-openaccount-home/src/components/SubscribePopup.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/components/SubscribePopup";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/components/SubscribePopup.js";define("pages/noaccount/st-openaccount-home/src/components/SubscribePopup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/components/SubscribePopup"],{3128:function(e,o,c){c.r(o);var n=c("ed09"),t=c("fc2c"),p={options:{styleIsolation:"shared"},components:{PopUp:function(){c.e("/pages/asyncCom/stock-ui/mp/mp-popup/index").then(function(){return resolve(c("ba2d"))}.bind(null,c)).catch(c.oe)}},props:{qrcodeUrl:{type:String,default:"//st.gtimg.com/image/apply/qrcode/ojt18p00gf162.png"},subscribePopupShow:{type:Boolean,default:!1}},setup:function(e,o){var c=o.emit,p=Object(n.inject)("stockBridge"),s=("mp"===p.ENV?{IS_PC:!1}:Object(t.detect)().env).IS_PC;return{subscribeBg:Object(n.computed)((function(){return"https://st.gtimg.com/image/apply/qrcode/".concat(s?"bg_pc_guide":"bg_guide_new",".png")})),closePopup:function(){c("closePopup")},stockBridge:p,IS_PC:s}}},s=(c("9198"),c("2877")),u=Object(s.a)(p,(function(){this.$createElement;this._self._c}),[],!1,null,"1ea2c8f4",null);o.default=u.exports},9198:function(e,o,c){var n=c("9e01");c.n(n).a},"9e01":function(e,o,c){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/components/SubscribePopup-create-component",{"/pages/noaccount/st-openaccount-home/src/components/SubscribePopup-create-component":function(e,o,c){c("543d").createComponent(c("3128"))}},[["/pages/noaccount/st-openaccount-home/src/components/SubscribePopup-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/components/SubscribePopup.js'});require("pages/noaccount/st-openaccount-home/src/components/SubscribePopup.js");$gwx3_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_6 || [];
function gz$gwx3_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_6=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_6";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.wxml'] = [$gwx3_XC_6, './pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.wxml'] = $gwx3_XC_6( './pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/components/dealerRights/lite";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.js";define("pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/components/dealerRights/lite"],{"0227":function(e,t,n){},"647e":function(e,t,n){var o=n("0227");n.n(o).a},cc17:function(e,t,n){n.r(t);var o=n("ed09"),c={props:{curBrokerItem:{type:Object,default:function(){return{}}}},setup:function(e){return{rightsUsable:Object(o.computed)((function(){var t,n;return null===(t=e.curBrokerItem)||void 0===t||null===(n=t.rights)||void 0===n?void 0:n.filter((function(e){return e.icon&&e.title&&e.text})).slice(0,4)}))}}},r=(n("647e"),n("2877")),a=Object(r.a)(c,(function(){this.$createElement;this._self._c}),[],!1,null,"b35a374a",null);t.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/components/dealerRights/lite-create-component",{"/pages/noaccount/st-openaccount-home/src/components/dealerRights/lite-create-component":function(e,t,n){n("543d").createComponent(n("cc17"))}},[["/pages/noaccount/st-openaccount-home/src/components/dealerRights/lite-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.js'});require("pages/noaccount/st-openaccount-home/src/components/dealerRights/lite.js");$gwx3_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_7 || [];
function gz$gwx3_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z([3,'action-sheet data-v-ca904f98'])
Z([3,' '])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([1,true])
Z([[7],[3,'title']])
Z([[7],[3,'sheetShow']])
Z([3,'5b9cadea-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'__i0__'])
Z([3,'broker'])
Z([[7],[3,'brokerList']])
Z([3,'code'])
Z([3,'sheet-item broker _div data-v-ca904f98'])
Z([3,'broker-info _div data-v-ca904f98'])
Z([[6],[[7],[3,'broker']],[3,'maintain']])
Z([[2,'&&'],[[6],[[7],[3,'broker']],[3,'intro']],[[2,'>'],[[6],[[6],[[7],[3,'broker']],[3,'intro']],[3,'length']],[1,0]]])
Z([3,'sheet-item-right _div data-v-ca904f98'])
Z([[6],[[7],[3,'broker']],[3,'showGuide']])
Z([[2,'==='],[[7],[3,'rightShow']],[[6],[[7],[3,'BROKER_SHEET_ICON']],[3,'BUTTON']]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_7=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_7_1()
var tSB=_mz(z,'action-sheet',['bind:__l',0,'bind:input',1,'class',1,'confirmTxt',2,'data-event-opts',3,'pickerStyle',4,'title',5,'value',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_n('view')
_rz(z,cZB,'class',14,xWB,oVB,gg)
var h1B=_n('view')
_rz(z,h1B,'class',15,xWB,oVB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,16,xWB,oVB,gg)){o2B.wxVkey=1
}
var c3B=_v()
_(h1B,c3B)
if(_oz(z,17,xWB,oVB,gg)){c3B.wxVkey=1
}
o2B.wxXCkey=1
c3B.wxXCkey=1
_(cZB,h1B)
var o4B=_n('view')
_rz(z,o4B,'class',18,xWB,oVB,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,19,xWB,oVB,gg)){l5B.wxVkey=1
}
else{l5B.wxVkey=2
var a6B=_v()
_(l5B,a6B)
if(_oz(z,20,xWB,oVB,gg)){a6B.wxVkey=1
}
a6B.wxXCkey=1
}
l5B.wxXCkey=1
_(cZB,o4B)
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=2
_2z(z,12,bUB,e,s,gg,eTB,'broker','__i0__','code')
_(r,tSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_7";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.wxml'] = [$gwx3_XC_7, './pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.wxml'] = $gwx3_XC_7( './pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.js";define("pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Objectvalues"),require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet"],{6943:function(e,t,n){},"86fd":function(e,t,n){n.r(t);var o=n("0ee1"),c=n("ed09"),r=n("fc2c"),a={options:{styleIsolation:"shared"},components:{ActionSheet:function(){n.e("/pages/asyncCom/stock-ui/mp/action-sheet/index").then(function(){return resolve(n("9be2"))}.bind(null,n)).catch(n.oe)}},props:{value:{type:Boolean,default:!0},title:{type:String,default:""},brokerList:{type:Array,default:function(){return[]}},businessType:{type:String,validate:function(e){return Object.values(o.b).includes(e)},default:o.b.APPLY},rightShow:{required:!0,type:String,validate:function(e){return Object.values(o.c).includes(e)},default:o.c.CHECK},curBrokerCode:{type:[String,Number],default:""}},setup:function(e,t){var n=t.emit,a=Object(c.ref)(!1),u=Object(c.inject)("stockBridge",{}),s=("mp"===u.ENV?{IS_ZXG:!1}:Object(r.detect)().env).IS_ZXG,i=Object(c.computed)((function(){var e="mp"===u.ENV?{IS_WEIXIN:!1,IS_MINA:!1}:Object(r.detect)().env,t=e.IS_WEIXIN,n=e.IS_MINA;return t&&!n&&!1}));return Object(c.watch)((function(){return e.value}),(function(e){a.value=e})),Object(c.watch)((function(){return a.value}),(function(t){n("input",t),!t&&e.businessType==o.b.APPLY&&u.report("trade.apply.homepage.pop_close"),t&&e.brokerList.find((function(e){return"10800"===e.code&&e.showGuide}))&&u.report("trade.guide_zhaoshang_btn_brow")})),{BIZ_TYPE:o.b,BROKER_SHEET_ICON:o.c,onSheetBtnTap:function(t){n("action",{type:e.businessType,broker:t})},sheetShow:a,jumpToDealerGuide:function(){n("jumpToDealerGuide")},isLite:!0,IS_ZXG:s,isWzqZJ:i}}},u=(n("ef8b"),n("2877")),s=Object(u.a)(a,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(t){e.sheetShow=t},e.e1=function(t){return t.stopPropagation(),e.jumpToDealerGuide(t)},e.e2=function(t,n){var o;return n=((o=arguments[arguments.length-1].currentTarget.dataset).eventParams||o["event-params"]).broker,t.stopPropagation(),e.onSheetBtnTap(n.code)})}),[],!1,null,"ca904f98",null);t.default=s.exports},ef8b:function(e,t,n){var o=n("6943");n.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet-create-component",{"/pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet-create-component":function(e,t,n){n("543d").createComponent(n("86fd"))}},[["/pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.js'});require("pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet.js");$gwx3_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_8 || [];
function gz$gwx3_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content-container _div data-v-3f6260f6'])
Z([3,'wrapper _div data-v-3f6260f6'])
Z([[7],[3,'rightsReadyFlag']])
Z([3,'center-contain _div data-v-3f6260f6'])
Z([3,'__l'])
Z([3,'data-v-3f6260f6'])
Z([[7],[3,'curBrokerItem']])
Z([3,'5a39ad23-1'])
Z([[7],[3,'applyBrokerList']])
Z(z[4])
Z([3,'__e'])
Z(z[5])
Z([[7],[3,'curBrokerCode']])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showActionSheet']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'BIZ_TYPE.SELECT']]]]]]]]]]])
Z([[7],[3,'showStatus']])
Z([3,'5a39ad23-2'])
Z(z[4])
Z(z[10])
Z(z[10])
Z(z[10])
Z([[6],[[7],[3,'curBrokerItem']],[3,'btnImg']])
Z(z[5])
Z(z[6])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^goToBind']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showActionSheet']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'BIZ_TYPE.BIND']]]]]]]]]],[[4],[[5],[[5],[1,'^goToApplyRecords']],[[4],[[5],[[4],[[5],[1,'goToApplyRecords']]]]]]]],[[4],[[5],[[5],[1,'^selectDealer']],[[4],[[5],[[4],[[5],[[5],[1,'dealerAction']],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'o']],[[4],[[5],[[5],[1,'type']],[[6],[[7],[3,'BIZ_TYPE']],[3,'APPLY']]]]],[[4],[[5],[[5],[1,'broker']],[[7],[3,'curBrokerCode']]]]],[[4],[[5],[[5],[1,'statType']],[1,'page']]]]]]]]]]]]]]])
Z([[7],[3,'detailInfo']])
Z([[7],[3,'hasDetailRights']])
Z([[7],[3,'hasEnteredOpenProcess']])
Z([[6],[[7],[3,'curBrokerItem']],[3,'hideBindEnte']])
Z([[6],[[7],[3,'curBrokerItem']],[3,'ipShow']])
Z([[7],[3,'isShowDetail']])
Z([[7],[3,'isShowMultiEntry']])
Z([[7],[3,'oemIpShow']])
Z([[7],[3,'openBtnText']])
Z([[6],[[7],[3,'curBrokerItem']],[3,'popText']])
Z([[7],[3,'routeQuery']])
Z([3,'5a39ad23-3'])
Z([[2,'=='],[[7],[3,'curBrokerCode']],[1,'10800']])
Z(z[2])
Z(z[4])
Z(z[10])
Z(z[10])
Z(z[10])
Z([[6],[[7],[3,'actSheetCfg']],[3,'brokerList']])
Z([[6],[[7],[3,'actSheetCfg']],[3,'type']])
Z(z[5])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^action']],[[4],[[5],[[4],[[5],[1,'dealerAction']]]]]]]],[[4],[[5],[[5],[1,'^jumpToDealerGuide']],[[4],[[5],[[4],[[5],[1,'jumpToDealerGuide']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([[6],[[7],[3,'actSheetCfg']],[3,'rightShow']])
Z([[6],[[7],[3,'actSheetCfg']],[3,'title']])
Z([[6],[[7],[3,'showStatus']],[3,'actionSheet']])
Z([3,'5a39ad23-4'])
Z(z[4])
Z(z[10])
Z(z[5])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closePopup']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z([[7],[3,'qrcodeUrl']])
Z([[6],[[7],[3,'showStatus']],[3,'subscribeSheet']])
Z([3,'5a39ad23-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_8=true;
var x=['./pages/noaccount/st-openaccount-home/src/pages/lite.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_8_1()
var e8B=_n('view')
_rz(z,e8B,'class',0,e,s,gg)
var o0B=_n('view')
_rz(z,o0B,'class',1,e,s,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,2,e,s,gg)){xAC.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',3,e,s,gg)
var cDC=_mz(z,'dealer-rigths',['bind:__l',4,'class',1,'curBrokerItem',2,'vueId',3],[],e,s,gg)
_(fCC,cDC)
var hEC=_mz(z,'broker-choose',['applyBrokerList',8,'bind:__l',1,'bind:click',2,'class',3,'curBrokerCode',4,'curBrokerItem',5,'data-event-opts',6,'showStatus',7,'vueId',8],[],e,s,gg)
_(fCC,hEC)
var oFC=_mz(z,'open-button',['bind:__l',17,'bind:goToApplyRecords',1,'bind:goToBind',2,'bind:selectDealer',3,'btnImg',4,'class',5,'curBrokerItem',6,'data-event-opts',7,'detailInfo',8,'hasDetailRights',9,'hasEnteredOpenProcess',10,'hideBindEnter',11,'ipShow',12,'isShowDetail',13,'isShowMultiEntry',14,'oemIpShow',15,'openBtnText',16,'popText',17,'routeQuery',18,'vueId',19],[],e,s,gg)
_(fCC,oFC)
_(xAC,fCC)
}
var oBC=_v()
_(o0B,oBC)
if(_oz(z,37,e,s,gg)){oBC.wxVkey=1
}
xAC.wxXCkey=1
xAC.wxXCkey=3
oBC.wxXCkey=1
_(e8B,o0B)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,38,e,s,gg)){b9B.wxVkey=1
var cGC=_mz(z,'select-broker-sheet',['bind:__l',39,'bind:action',1,'bind:input',2,'bind:jumpToDealerGuide',3,'brokerList',4,'businessType',5,'class',6,'data-event-opts',7,'rightShow',8,'title',9,'value',10,'vueId',11],[],e,s,gg)
_(b9B,cGC)
}
var oHC=_mz(z,'subscribe-popup',['bind:__l',51,'bind:closePopup',1,'class',2,'data-event-opts',3,'qrcodeUrl',4,'subscribePopupShow',5,'vueId',6],[],e,s,gg)
_(e8B,oHC)
b9B.wxXCkey=1
b9B.wxXCkey=3
_(r,e8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_8";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/pages/lite.wxml'] = [$gwx3_XC_8, './pages/noaccount/st-openaccount-home/src/pages/lite.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/pages/lite.wxml'] = $gwx3_XC_8( './pages/noaccount/st-openaccount-home/src/pages/lite.wxml' );
	;__wxRoute = "pages/noaccount/st-openaccount-home/src/pages/lite";__wxRouteBegin = true;__wxAppCurrentFile__="pages/noaccount/st-openaccount-home/src/pages/lite.js";define("pages/noaccount/st-openaccount-home/src/pages/lite.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/noaccount/st-openaccount-home/src/pages/lite"],{"4cfd":function(e,n,o){o.r(n);var t=o("7765"),c={name:"StActApplyNoaccount",options:{styleIsolation:"shared"},components:{selectBrokerSheet:function(){o.e("/pages/noaccount/st-openaccount-home/src/components/selectBrokerSheet").then(function(){return resolve(o("86fd"))}.bind(null,o)).catch(o.oe)},dealerRigths:function(){o.e("/pages/noaccount/st-openaccount-home/src/components/dealerRights/lite").then(function(){return resolve(o("cc17"))}.bind(null,o)).catch(o.oe)},OpenButton:function(){o.e("/pages/noaccount/st-openaccount-home/src/components/OpenBtn").then(function(){return resolve(o("caf8"))}.bind(null,o)).catch(o.oe)},SubscribePopup:function(){o.e("/pages/noaccount/st-openaccount-home/src/components/SubscribePopup").then(function(){return resolve(o("3128"))}.bind(null,o)).catch(o.oe)},brokerChoose:function(){o.e("/pages/noaccount/st-openaccount-home/src/components/BrokerChoose").then(function(){return resolve(o("2d91"))}.bind(null,o)).catch(o.oe)}},props:o("f153").a,setup:function(e,n){var o=n.emit;return Object(t.a)(e,o)}},s=(o("f36f"),o("2877")),a=Object(s.a)(c,(function(){var e=this;e.$createElement;e._self._c,e._isMounted||(e.e0=function(n){e.showStatus.actionSheet=n},e.e1=function(n){e.showStatus.subscribeSheet=!1})}),[],!1,null,"3f6260f6",null);n.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/noaccount/st-openaccount-home/src/pages/lite-create-component",{"/pages/noaccount/st-openaccount-home/src/pages/lite-create-component":function(e,n,o){o("543d").createComponent(o("4cfd"))}},[["/pages/noaccount/st-openaccount-home/src/pages/lite-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/noaccount/st-openaccount-home/src/pages/lite.js'});require("pages/noaccount/st-openaccount-home/src/pages/lite.js");