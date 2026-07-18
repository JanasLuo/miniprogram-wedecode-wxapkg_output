var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/hotVideo/components/commentInput/_index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['pages/hotVideo/components/commentModal/_index.json'] = {"component":true,"usingComponents":{"bottomModal":"../../../../components/bottomModal/index","comment-input":"../commentInput/_index","reportModal":"../../../../components/reportModal/index"}};
		__wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.json'] = {"usingComponents":{"long-comment":"../../../movie/components/longComment/_index"}};
		__wxAppCode__['pages/hotVideo/index.json'] = {"navigationBarTitleText":"热门短视频","usingComponents":{}};
		__wxAppCode__['pages/hotVideo/play.json'] = {"navigationStyle":"custom","navigationBarTitleText":"热门短视频","usingComponents":{"customnavigation":"../../components/navigation/index","comment-modal":"./components/commentModal/_index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/hotVideo/components/commentModal/_index.wxml"]=["./pages/hotVideo/components/commentReply/_comment-reply.wxml",];__WXML_DEP__["./pages/hotVideo/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/hotVideo/play.wxml"]=["./footer.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41 || [];
__WXML_GLOBAL__.ops_set.$gwx41=z;
__WXML_GLOBAL__.ops_init.$gwx41=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx41();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/hotVideo/components/commentReply/_comment-reply.wxss'))__COMMON_STYLESHEETS__['./pages/hotVideo/components/commentReply/_comment-reply.wxss']=[".",[1],"reply-item{background:#fff;padding:",[0,30]," 0 0 ",[0,30],"}\n.",[1],"reply-item .",[1],"head-img{border:",[0,1]," solid rgba(42,42,42,.05);border-radius:50%;display:block;float:left;height:",[0,60],";margin-left:",[0,2],";margin-top:",[0,5],";width:",[0,60],"}\n.",[1],"reply-item .",[1],"main{border-bottom:",[0,1]," solid #e6e6e6;margin-left:",[0,90],";padding-bottom:",[0,31],";padding-right:",[0,30],"}\n.",[1],"reply-item .",[1],"pro-score{color:#ffb400;float:right;font-size:",[0,40],";margin-top:",[0,6],"}\n.",[1],"reply-item .",[1],"pro-score::after{content:\x22分\x22;font-size:",[0,24],"}\n.",[1],"reply-item .",[1],"top{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,70],";-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"reply-item .",[1],"top .",[1],"left{-webkit-flex:5;flex:5}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,24],";-webkit-justify-content:flex-start;justify-content:flex-start;margin-right:",[0,60],"}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"nickname{color:#666;font-family:PingFangSC-Medium;font-weight:500;max-width:",[0,350],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"icon{height:",[0,28],";margin-left:",[0,10],";width:",[0,62],"}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"tag{border:",[0,1]," solid #ffb341;border-radius:",[0,4],";color:#ffb341;font-size:",[0,18],";margin-left:",[0,10],";padding:0 ",[0,2],"}\n.",[1],"reply-item .",[1],"top .",[1],"left .",[1],"name .",[1],"tag.",[1],"buy{border-color:#44aef6;color:#44aef6}\n.",[1],"reply-item .",[1],"top .",[1],"right{-webkit-flex:1;flex:1;height:100%;-webkit-justify-content:flex-end;justify-content:flex-end}\n.",[1],"reply-item .",[1],"top .",[1],"right,.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;position:relative}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve{border:none;border-radius:",[0,26],";color:#999;-webkit-flex-direction:row;flex-direction:row;font-family:PingFangSC-Regular;font-size:",[0,22],";letter-spacing:0;padding:",[0,8]," ",[0,20],"}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve::after{border:",[0,2]," solid #ccc;border-radius:",[0,52],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve-img{height:",[0,24],";margin-right:",[0,10],";position:relative;width:",[0,24],"}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve.",[1],"approved{color:#ef4238}\n.",[1],"reply-item .",[1],"top .",[1],"right .",[1],"approve.",[1],"approved .",[1],"animation-icon{-webkit-animation:approve-keyframes .6s ease-out;animation:approve-keyframes .6s ease-out}\n.",[1],"reply-item .",[1],"content{color:#333;font-size:",[0,30],";line-height:1.4;margin-right:",[0,8],";margin-top:",[0,10],";text-align:left}\n.",[1],"reply-item .",[1],"reply-info{background:#fff;color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,32],";margin-top:",[0,14],";text-align:left}\n.",[1],"reply-item .",[1],"reply-info .",[1],"name{color:#5a7cab}\n.",[1],"reply-item .",[1],"reply-info .",[1],"content{color:#999;font-size:",[0,30],";line-height:",[0,42],"}\n.",[1],"reply-item .",[1],"arrow-ent{background:#eff0f2;cursor:pointer;display:inline-block;height:",[0,22],";margin-bottom:",[0,-20],";margin-left:",[0,20],";-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,22],"}\n.",[1],"reply-item .",[1],"footer{-webkit-align-items:center;align-items:center;color:#999;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,22],";-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,18],"}\n.",[1],"reply-item .",[1],"footer-left{overflow:hidden;text-align:left;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"reply-item .",[1],"footer-left .",[1],"attribution{margin-left:",[0,8],"}\n.",[1],"reply-item .",[1],"footer .",[1],"right{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:flex-end;justify-content:flex-end;position:relative}\n.",[1],"reply-item .",[1],"footer .",[1],"right .",[1],"omit{display:block;height:",[0,26],";margin-right:",[0,-10],";padding:",[0,10],";position:relative;width:",[0,26],"}\n.",[1],"reply-item .",[1],"footer .",[1],"arrow{height:",[0,14],";right:",[0,34],";-webkit-transform:rotate(45deg);transform:rotate(45deg);width:",[0,14],"}\n.",[1],"reply-item .",[1],"footer .",[1],"arrow,.",[1],"reply-item .",[1],"footer .",[1],"operate{background-color:#585b61;bottom:0;margin:auto;position:absolute;top:0}\n.",[1],"reply-item .",[1],"footer .",[1],"operate{-webkit-align-items:center;align-items:center;border-radius:",[0,4],";color:#fff;-webkit-flex-direction:row;flex-direction:row;float:left;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,66],";line-height:",[0,66],";right:",[0,39],";z-index:18}\n.",[1],"reply-item .",[1],"footer .",[1],"operate .",[1],"share{height:100%;line-height:",[0,66],";text-align:center;width:",[0,111],"}\n.",[1],"reply-item .",[1],"footer .",[1],"operate .",[1],"line{background-color:grey;height:",[0,46],";width:",[0,2],"}\n.",[1],"m-hide{display:none}\n.",[1],"m-flex{display:-webkit-flex;display:flex}\n.",[1],"btn-delete{background-image:url(https://s0.pipi.cn/wxapp/images/btn-delete-red.png);background-size:cover;height:",[0,32],";margin-right:",[0,12],";width:",[0,26],"}\n@-webkit-keyframes approve-keyframes{0%{-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n60%{-webkit-transform:rotate(-30deg);transform:rotate(-30deg);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n100%{opacity:1;-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n}@keyframes approve-keyframes{0%{-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n60%{-webkit-transform:rotate(-30deg);transform:rotate(-30deg);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n100%{opacity:1;-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n}.",[1],"comment .",[1],"main .",[1],"footer .",[1],"right{padding-top:",[0,2],"!important}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/hotVideo/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/hotVideo/');$gwx41_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_0 || [];
function gz$gwx41_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reply-text'])
Z([3,'test-input'])
Z([a,[3,'bottom:'],[[7],[3,'bottom']],[3,'px; padding-bottom:'],[[2,'?:'],[[7],[3,'isKeyboardFocus']],[1,'16rpx'],[1,null]]])
Z([a,[3,'container '],[[2,'?:'],[[2,'||'],[[7],[3,'isShowSend']],[[2,'>'],[[6],[[7],[3,'replyContent']],[3,'length']],[1,0]]],[1,'container-send'],[1,'']]])
Z([3,'content-wrapper'])
Z([3,'msg-wrapper'])
Z([[7],[3,'replyFocus']])
Z([1,false])
Z([1,true])
Z([3,'bindblurTap'])
Z([3,'keyboardShow'])
Z([3,'txtChange'])
Z([3,'doNothing'])
Z([a,[3,'content '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isTipCount']]],[[2,'!'],[[7],[3,'isIphone']]]],[1,'height36'],[1,'']]])
Z([3,'35'])
Z([3,'true'])
Z(z[6])
Z([1,500])
Z([3,'message'])
Z([[7],[3,'placeholder']])
Z(z[7])
Z([[7],[3,'replyContent']])
Z([3,'toggleEdit'])
Z([3,'content color-gray'])
Z([a,[[2,'||'],[[7],[3,'replyContent']],[[7],[3,'placeholder']]]])
Z([[2,'&&'],[[7],[3,'replyContent']],[[2,'>'],[[7],[3,'count']],[1,0]]])
Z([3,'total'])
Z([a,[[7],[3,'wordsTip']]])
Z([[2,'?:'],[[7],[3,'isLogin']],[1,'saveReplyTap'],[1,'goToLogin']])
Z([[2,'?:'],[[7],[3,'isTipCount']],[1,'btn-save'],[1,'btn-save-disabled']])
Z([3,'发送'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_0=true;
var x=['./pages/hotVideo/components/commentInput/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_0_1()
var oB=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',5,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'textarea',['adjustPosition',7,'autoHeight',1,'bindblur',2,'bindfocus',3,'bindinput',4,'catchtouchmove',5,'class',6,'cursorSpacing',7,'fixed',8,'focus',9,'maxlength',10,'name',11,'placeholder',12,'showConfirmBar',13,'value',14],[],e,s,gg)
_(hG,oH)
}
else{hG.wxVkey=2
var cI=_mz(z,'view',['bindtap',22,'class',1],[],e,s,gg)
var oJ=_oz(z,24,e,s,gg)
_(cI,oJ)
_(hG,cI)
}
hG.wxXCkey=1
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,25,e,s,gg)){fE.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',26,e,s,gg)
var aL=_oz(z,27,e,s,gg)
_(lK,aL)
_(fE,lK)
}
fE.wxXCkey=1
_(xC,oD)
var tM=_mz(z,'view',['bindtap',28,'class',1],[],e,s,gg)
var eN=_oz(z,30,e,s,gg)
_(tM,eN)
_(xC,tM)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentInput/_index.wxml'] = [$gwx41_XC_0, './pages/hotVideo/components/commentInput/_index.wxml'];else __wxAppCode__['pages/hotVideo/components/commentInput/_index.wxml'] = $gwx41_XC_0( './pages/hotVideo/components/commentInput/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/hotVideo/components/commentInput/_index.wxss'] = setCssToHead([".",[1],"reply-text{background:#fff;box-shadow:inset 0 ",[0,1]," 0 0 #d8d8d8;box-sizing:border-box;padding:",[0,16]," ",[0,30]," max(",[0,16],",env(safe-area-inset-bottom));position:fixed;width:100%;z-index:25}\n.",[1],"reply-text .",[1],"container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;position:relative}\n.",[1],"reply-text .",[1],"container .",[1],"reply-approve{height:",[0,44],";margin-right:",[0,50],";position:relative;vertical-align:middle}\n.",[1],"reply-text .",[1],"container .",[1],"reply-approve-img{height:",[0,44],";width:",[0,44],"}\n.",[1],"reply-text .",[1],"container .",[1],"reply-approve-number{color:#666;font-family:URWDIN-Medium;font-size:",[0,20],";font-weight:500;position:absolute;right:",[0,-37],";text-align:left;top:",[0,-11],";width:",[0,52],"}\n.",[1],"reply-text .",[1],"container .",[1],"reply-approve-active{color:#f03d37}\n.",[1],"reply-text .",[1],"container .",[1],"reply-comment{height:",[0,44],";margin-right:",[0,50],";position:relative;vertical-align:middle}\n.",[1],"reply-text .",[1],"container .",[1],"reply-comment-img{height:",[0,44],";width:",[0,44],"}\n.",[1],"reply-text .",[1],"container .",[1],"reply-comment-number{color:#666;font-family:URWDIN-Medium;font-size:",[0,20],";font-weight:500;position:absolute;right:",[0,-50],";text-align:left;top:",[0,-11],";width:",[0,52],"}\n.",[1],"reply-text .",[1],"container .",[1],"reply-share{height:",[0,44],";width:",[0,44],"}\n.",[1],"reply-text .",[1],"container .",[1],"content-wrapper{background-color:#f5f5f5;border-radius:",[0,36],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin-right:",[0,30],";overflow:hidden;padding:",[0,14]," ",[0,30],";width:",[0,550],"}\n.",[1],"reply-text .",[1],"container .",[1],"content-wrapper .",[1],"content{color:#333;font-family:PingFangSC-Regular;font-size:",[0,28],";line-height:",[0,40],";max-height:",[0,160],"!important;overflow:hidden;text-align:left;width:100%}\n.",[1],"reply-text .",[1],"container .",[1],"content-wrapper .",[1],"total{color:#ccc;font-family:PingFangSC-Regular;font-size:",[0,24],";margin-top:",[0,5],";text-align:right}\n.",[1],"reply-text .",[1],"container .",[1],"content-wrapper .",[1],"color-gray{color:#666}\n.",[1],"reply-text .",[1],"container-send{-webkit-align-items:flex-end;align-items:flex-end;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"reply-text .",[1],"container-send .",[1],"content-wrapper{margin-right:0;width:",[0,550],"}\n.",[1],"reply-text .",[1],"btn-save{-webkit-align-items:center;align-items:center;background:#fff;border:none;border-radius:",[0,36],";box-sizing:border-box;color:#f03d37;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,68],";-webkit-justify-content:center;justify-content:center;margin:0;position:relative;text-align:center;width:",[0,116],"}\n.",[1],"reply-text .",[1],"btn-save::after{border:",[0,2]," solid #f03d37;border-radius:",[0,72],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"reply-text .",[1],"btn-save-disabled{-webkit-align-items:center;align-items:center;background:#fff;border:none;border-radius:",[0,36],";box-sizing:border-box;color:#f03d37;color:#999;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,68],";-webkit-justify-content:center;justify-content:center;margin:0;position:relative;text-align:center;width:",[0,116],"}\n.",[1],"reply-text .",[1],"btn-save-disabled::after{border:",[0,2]," solid #f03d37;border:",[0,2]," solid #e8e8e8;border-radius:",[0,72],";box-sizing:border-box;content:\x22\x22;height:200%;left:0;position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%}\n.",[1],"reply-text .",[1],"share-social-tip{background-color:#fff;border-radius:",[0,16],";bottom:",[0,100],";box-shadow:0 0 ",[0,8]," 0 rgba(0,0,0,.1);display:-webkit-flex;display:flex;position:absolute;right:0;width:",[0,366],";z-index:99}\n.",[1],"reply-text .",[1],"share-social-tip,.",[1],"reply-text .",[1],"tip-item{-webkit-align-items:center;align-items:center;height:",[0,80],";-webkit-justify-content:center;justify-content:center}\n.",[1],"reply-text .",[1],"tip-item{background:#fff!important;box-sizing:border-box;display:-webkit-inline-flex;display:inline-flex;margin:0;padding:0}\n.",[1],"reply-text .",[1],"tip-item::after{border:none}\n.",[1],"reply-text .",[1],"tip-line{background:#e8e8e8;display:inline-block;height:",[0,40],";margin:0 ",[0,30],";width:",[0,2],"}\n.",[1],"reply-text .",[1],"tip-item-img{height:",[0,36],";width:",[0,36],"}\n.",[1],"reply-text .",[1],"tip-item-text{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";line-height:",[0,26],";margin-left:",[0,12],"}\n",],undefined,{path:"./pages/hotVideo/components/commentInput/_index.wxss"});
}$gwx41_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_1 || [];
function gz$gwx41_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeShare'])
Z([3,'bottomModal'])
Z([[7],[3,'isScrollToTop']])
Z([3,'closeCommentTip'])
Z([3,'doNothing'])
Z([3,'bottom-modal value'])
Z([3,'body'])
Z([3,'bottom-modal-head'])
Z([3,'bottom-modal-title'])
Z([a,[3,'评论'],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]],[[2,'+'],[[2,'+'],[1,'（'],[[6],[[7],[3,'comments']],[3,'length']]],[1,'）']],[1,'']]])
Z([3,'closeBottomModal'])
Z([3,'bottom-modal-img'])
Z([3,'https://p0.meituan.net/scarlett/7de1c726e649885c63c3af444d072efc703.png'])
Z([[2,'!'],[[7],[3,'isNoComment']]])
Z([3,'bindscroll'])
Z([3,'nextPage'])
Z([1,true])
Z([3,'true'])
Z([[7],[3,'scrollTop']])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'rpx;background:#fff']])
Z([3,'reply-container'])
Z([[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]])
Z([3,'list'])
Z([[7],[3,'comments']])
Z([3,'id'])
Z([[7],[3,'isLoadTemplate']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'ugcType',[1,1]]],[[8],'index',[[7],[3,'index']]]],[[8],'theme',[[7],[3,'theme']]]],[[8],'diy',[[7],[3,'diy']]]],[[8],'bid',[1,'c_mlu98pf7']]],[[8],'commentId',[[7],[3,'cid']]]],[[8],'userId',[[7],[3,'userId']]]])
Z([3,'reply'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'comments']],[3,'length']]],[[2,'!'],[[7],[3,'isReplyListLoading']]]])
Z([3,'reply-none'])
Z([3,'reply-none-text'])
Z([3,'暂无回复，'])
Z([3,'toggleEdit'])
Z([3,'reply-none-say'])
Z([3,'说说你的看法'])
Z([[2,'&&'],[[7],[3,'hasMore']],[[2,'>'],[[6],[[7],[3,'comments']],[3,'length']],[1,0]]])
Z([3,'load-more'])
Z([3,'加载更多...'])
Z(z[25])
Z([3,'reSetReply'])
Z([3,'saveReplyTap'])
Z([3,'shareTap'])
Z([3,'toggleCmtApprove'])
Z([3,'toggleModalScroll'])
Z([[7],[3,'bottom']])
Z([3,'comment-input'])
Z([[6],[[7],[3,'ocm']],[3,'id']])
Z([[6],[[7],[3,'ocm']],[3,'likedByCurrentUser']])
Z([3,'commentInput'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'ocm']])
Z([[7],[3,'replyFocus']])
Z([[7],[3,'placeholder']])
Z([3,'out'])
Z([a,z[19][1],z[19][2],z[19][3]])
Z([3,'out-img'])
Z([3,'//p0.meituan.net/scarlett/bea362b85c9743a28b55179773000aeb11585.png'])
Z([3,'out-del'])
Z([3,'内容已被删除'])
Z([3,'report'])
Z([[2,'||'],[[7],[3,'movieId']],[1,'']])
Z([[9],[[8],'video_id',[[7],[3,'videoId']]],[[8],'commentId',[[7],[3,'replyId']]]])
Z([[7],[3,'showReport']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_1=true;
var x=['./pages/hotVideo/components/commentModal/_index.wxml','../commentReply/_comment-reply.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_1_1()
var oP=e_[x[0]].i
_ai(oP,x[1],e_,x[0],1,1)
var xQ=_mz(z,'bottomModal',['catch:onMaskTap',0,'id',1,'isScrollToTop',1],[],e,s,gg)
var oR=_mz(z,'view',['catchtap',3,'catchtouchmove',1,'class',2,'slot',3],[],e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',7,e,s,gg)
var hU=_n('text')
_rz(z,hU,'class',8,e,s,gg)
var oV=_oz(z,9,e,s,gg)
_(hU,oV)
_(cT,hU)
var cW=_mz(z,'image',['bindtap',10,'class',1,'src',2],[],e,s,gg)
_(cT,cW)
_(oR,cT)
var fS=_v()
_(oR,fS)
if(_oz(z,13,e,s,gg)){fS.wxVkey=1
var oX=_n('view')
var aZ=_mz(z,'scroll-view',['scrollWithAnimation',-1,'catchscroll',14,'catchscrolltolower',1,'enableBackToTop',2,'scrollY',3,'scrollTop',4,'style',5],[],e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',20,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,21,e,s,gg)){b3.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',22,e,s,gg)
var o6=_v()
_(x5,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_v()
_(o0,oBB)
if(_oz(z,25,h9,c8,gg)){oBB.wxVkey=1
var lCB=_v()
_(oBB,lCB)
var aDB=_oz(z,27,h9,c8,gg)
var tEB=_gd(x[0],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,26,h9,c8,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[0],1,906)
}
oBB.wxXCkey=1
return o0
}
o6.wxXCkey=2
_2z(z,23,f7,e,s,gg,o6,'item','index','id')
_(b3,x5)
}
var o4=_v()
_(e2,o4)
if(_oz(z,28,e,s,gg)){o4.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',29,e,s,gg)
var oHB=_n('text')
_rz(z,oHB,'class',30,e,s,gg)
var xIB=_oz(z,31,e,s,gg)
_(oHB,xIB)
_(bGB,oHB)
var oJB=_mz(z,'text',['catchtap',32,'class',1],[],e,s,gg)
var fKB=_oz(z,34,e,s,gg)
_(oJB,fKB)
_(bGB,oJB)
_(o4,bGB)
}
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,e2)
var t1=_v()
_(aZ,t1)
if(_oz(z,35,e,s,gg)){t1.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',36,e,s,gg)
var hMB=_oz(z,37,e,s,gg)
_(cLB,hMB)
_(t1,cLB)
}
t1.wxXCkey=1
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,38,e,s,gg)){lY.wxVkey=1
var oNB=_mz(z,'comment-input',['bind:reSetReply',39,'bind:saveReplyTap',1,'bind:shareTap',2,'bind:toggleApprove',3,'bind:toggleModalScroll',4,'bottom',5,'class',6,'data-cid',7,'data-likedbycurrentuser',8,'id',9,'isLogin',10,'ocm',11,'replyFocus',12,'tips',13],[],e,s,gg)
_(lY,oNB)
}
lY.wxXCkey=1
lY.wxXCkey=3
_(fS,oX)
}
else{fS.wxVkey=2
var cOB=_mz(z,'view',['class',53,'style',1],[],e,s,gg)
var oPB=_mz(z,'image',['class',55,'src',1],[],e,s,gg)
_(cOB,oPB)
var lQB=_n('view')
_rz(z,lQB,'class',57,e,s,gg)
var aRB=_oz(z,58,e,s,gg)
_(lQB,aRB)
_(cOB,lQB)
_(fS,cOB)
}
var tSB=_mz(z,'reportModal',['bindreport',59,'movieId',1,'reportParam',2,'showReport',3],[],e,s,gg)
_(oR,tSB)
fS.wxXCkey=1
fS.wxXCkey=3
_(xQ,oR)
_(r,xQ)
oP.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentModal/_index.wxml'] = [$gwx41_XC_1, './pages/hotVideo/components/commentModal/_index.wxml'];else __wxAppCode__['pages/hotVideo/components/commentModal/_index.wxml'] = $gwx41_XC_1( './pages/hotVideo/components/commentModal/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/hotVideo/components/commentModal/_index.wxss'] = setCssToHead([[2,"./pages/hotVideo/components/commentReply/_comment-reply.wxss"],".",[1],"bottom-modal{-webkit-overflow-scrolling:touch;background:#fff;background-color:#fff;overflow:scroll;padding-bottom:calc(env(safe-area-inset-bottom) + ",[0,100],");position:relative}\n.",[1],"bottom-modal-head{color:#333;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;line-height:",[0,48],";padding:",[0,30],";position:relative;text-align:center}\n.",[1],"bottom-modal-img{height:",[0,24],";overflow:visible;padding:",[0,10],";position:absolute;right:",[0,10],";top:",[0,30],";width:",[0,24],"}\n.",[1],"bottom-modal-img::after{bottom:",[0,-20],";content:\x22\x22;left:",[0,-20],";position:absolute;right:",[0,-20],";top:",[0,-20],"}\n.",[1],"bottom-modal-comment{border:",[0,1]," solid red}\n.",[1],"bottom-modal .",[1],"out{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"bottom-modal .",[1],"out-img{height:",[0,200],";margin-bottom:",[0,28],";width:",[0,200],"}\n.",[1],"bottom-modal .",[1],"out-del{color:#999;font-family:PingFangSC-Regular;font-size:",[0,30],";letter-spacing:",[0,1.76],";text-align:center}\n.",[1],"reply-container{background-color:#f5f5f5;margin-top:",[0,30],";position:relative}\n.",[1],"reply-container .",[1],"hot-reply{margin-bottom:",[0,16],"}\n.",[1],"reply-container .",[1],"reply-title{background:#fff;padding:0 ",[0,30],";text-align:left}\n.",[1],"reply-container .",[1],"reply-title-text{color:#333;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;line-height:",[0,36],"}\n.",[1],"reply-container .",[1],"reply-title-number{color:#999;font-family:PingFangSC-Medium;font-size:",[0,26],";line-height:",[0,36],";margin-left:",[0,20],"}\n.",[1],"reply-container .",[1],"reply-all{padding:",[0,30]," ",[0,30]," 0}\n.",[1],"reply-container .",[1],"reply-hot{margin-bottom:",[0,16],"}\n.",[1],"reply-container .",[1],"reply-none{background:#fff;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding-top:",[0,110],"}\n.",[1],"reply-container .",[1],"reply-none-text{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],"}\n.",[1],"reply-container .",[1],"reply-none-say{border-bottom:",[0,1]," solid #466b9f;color:#466b9f;font-family:PingFangSC-Regular;font-size:",[0,26],"}\n.",[1],"load-more{color:#999;font-size:",[0,28],";padding:",[0,20],";text-align:center}\n",],undefined,{path:"./pages/hotVideo/components/commentModal/_index.wxss"});
}$gwx41_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_2 || [];
function gz$gwx41_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reply'])
Z([3,'reply-item scroll-view-stats'])
Z([3,'b_gksojlcy'])
Z([3,'b_movie_b_gksojlcy_mv'])
Z([[9],[[8],'movie_id',[[7],[3,'movieId']]],[[8],'custom',[[9],[[9],[[8],'commentId',[[7],[3,'commentId']]],[[8],'bookId',[1,'']]],[[8],'replyId',[[7],[3,'id']]]]]])
Z([3,'head-img'])
Z([[6],[[7],[3,'author']],[3,'avatarurl']])
Z([3,'main'])
Z([3,'top'])
Z([3,'left'])
Z([3,'name'])
Z([3,'nickname'])
Z([a,[[6],[[7],[3,'author']],[3,'nickName']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'author']],[3,'levelpathBlack']],[1,'']],[[2,'>'],[[6],[[7],[3,'author']],[3,'userLevel']],[1,0]]])
Z([3,'icon'])
Z([[6],[[7],[3,'author']],[3,'levelpathBlack']])
Z([3,'right'])
Z([3,'toggleApproveCmt'])
Z([a,[3,'approve '],[[2,'?:'],[[7],[3,'likedByCurrentUser']],[1,'approved'],[1,'']]])
Z([[7],[3,'likedByCurrentUser']])
Z([[7],[3,'id']])
Z([[7],[3,'index']])
Z([a,[3,'approve-img '],[[2,'?:'],[[7],[3,'animation']],[1,'animation-icon'],[1,'']]])
Z([[2,'?:'],[[7],[3,'likedByCurrentUser']],[1,'https://p1.meituan.net/scarlett/693334761482eac2e2b4c2edb6bb401b1161.png'],[1,'https://p0.meituan.net/scarlett/80f9c16d3e6ad90f7bc74cc4249b24151600.png']])
Z([a,[[2,'?:'],[[2,'>='],[1,0],[[7],[3,'upCount']]],[1,'赞'],[[7],[3,'upCount']]]])
Z([3,'replyTap'])
Z([3,'content'])
Z(z[20])
Z([[6],[[7],[3,'author']],[3,'nickName']])
Z(z[0])
Z([a,[[7],[3,'text']]])
Z([[7],[3,'refComment']])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'refComment']],[3,'deleted']]],[1,'replyTap'],[1,'']])
Z([3,'reply-info'])
Z([[6],[[7],[3,'refComment']],[3,'id']])
Z([[6],[[7],[3,'refComment']],[3,'nick']])
Z(z[0])
Z([3,'body'])
Z(z[31])
Z(z[10])
Z([a,[3,'@'],[[2,'?:'],[[6],[[6],[[7],[3,'refComment']],[3,'author']],[3,'nickName']],[[6],[[6],[[7],[3,'refComment']],[3,'author']],[3,'nickName']],[1,'']],[3,'：']])
Z([3,'reply-content'])
Z([a,[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'refComment']],[3,'deleted']]],[[6],[[7],[3,'refComment']],[3,'text']]],[[6],[[7],[3,'refComment']],[3,'text']],[1,'内容已被删除']]])
Z([3,'footer'])
Z([3,'footer-left'])
Z([a,[[7],[3,'tm']]])
Z([[7],[3,'ipLocName']])
Z([3,'attribution'])
Z([a,[[7],[3,'ipLocName']]])
Z([[2,'!'],[[7],[3,'diy']]])
Z(z[16])
Z([3,'toggleShowShare'])
Z([3,'omit'])
Z(z[20])
Z([3,'https://p1.meituan.net/scarlett/e77f1bdc7c5aa312448da95c05487fc4135.png'])
Z([a,[3,'arrow '],[[2,'?:'],[[2,'!'],[[7],[3,'isComShow']]],[1,'m-hide'],[1,'']]])
Z([a,[3,'operate '],[[2,'?:'],[[2,'!'],[[7],[3,'isComShow']]],[1,'m-hide'],[1,'m-flex']]])
Z([[2,'==='],[[6],[[7],[3,'author']],[3,'id']],[[7],[3,'userId']]])
Z([3,'line'])
Z([3,'deleteReplyTap'])
Z([3,'share'])
Z(z[20])
Z(z[0])
Z([3,'删除'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'author']],[3,'id']],[1,'']],[[2,'!='],[[6],[[7],[3,'author']],[3,'id']],[[7],[3,'userId']]]])
Z([3,'shareTap'])
Z(z[60])
Z(z[20])
Z([3,'3'])
Z(z[0])
Z([3,'举报'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_2=true;
var x=['./pages/hotVideo/components/commentReply/_comment-reply.wxml'];d_[x[0]]={}
d_[x[0]]["reply"]=function(e,s,r,gg){
var z=gz$gwx41_XC_2_1()
var b=x[0]+':reply'
r.wxVkey=b
gg.f=$gdc(f_["./pages/hotVideo/components/commentReply/_comment-reply.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'data-val_bid',1,'data-view_bid',2,'data-view_lab',3],[],e,s,gg)
var xC=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',7,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',9,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',10,e,s,gg)
var oJ=_n('text')
_rz(z,oJ,'class',11,e,s,gg)
var lK=_oz(z,12,e,s,gg)
_(oJ,lK)
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,13,e,s,gg)){cI.wxVkey=1
var aL=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(cI,aL)
}
cI.wxXCkey=1
_(hG,oH)
_(cF,hG)
var tM=_n('view')
_rz(z,tM,'class',16,e,s,gg)
var eN=_mz(z,'view',['catchtap',17,'class',1,'data-approved',2,'data-id',3,'data-index',4],[],e,s,gg)
var bO=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(eN,bO)
var oP=_oz(z,24,e,s,gg)
_(eN,oP)
_(tM,eN)
_(cF,tM)
_(oD,cF)
var xQ=_mz(z,'view',['catchtap',25,'class',1,'data-id',2,'data-nick',3,'data-type',4],[],e,s,gg)
var oR=_n('text')
var fS=_oz(z,30,e,s,gg)
_(oR,fS)
_(xQ,oR)
_(oD,xQ)
var fE=_v()
_(oD,fE)
if(_oz(z,31,e,s,gg)){fE.wxVkey=1
var cT=_mz(z,'view',['catchtap',32,'class',1,'data-id',2,'data-nick',3,'data-type',4],[],e,s,gg)
var hU=_n('long-comment')
var oV=_n('view')
_rz(z,oV,'slot',37,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,38,e,s,gg)){cW.wxVkey=1
var oX=_n('text')
_rz(z,oX,'class',39,e,s,gg)
var lY=_oz(z,40,e,s,gg)
_(oX,lY)
_(cW,oX)
}
var aZ=_n('text')
_rz(z,aZ,'class',41,e,s,gg)
var t1=_oz(z,42,e,s,gg)
_(aZ,t1)
_(oV,aZ)
cW.wxXCkey=1
_(hU,oV)
_(cT,hU)
_(fE,cT)
}
var e2=_n('view')
_rz(z,e2,'class',43,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',44,e,s,gg)
var o6=_n('text')
var f7=_oz(z,45,e,s,gg)
_(o6,f7)
_(o4,o6)
var x5=_v()
_(o4,x5)
if(_oz(z,46,e,s,gg)){x5.wxVkey=1
var c8=_n('text')
_rz(z,c8,'class',47,e,s,gg)
var h9=_oz(z,48,e,s,gg)
_(c8,h9)
_(x5,c8)
}
x5.wxXCkey=1
_(e2,o4)
var b3=_v()
_(e2,b3)
if(_oz(z,49,e,s,gg)){b3.wxVkey=1
var o0=_n('view')
_rz(z,o0,'class',50,e,s,gg)
var cAB=_mz(z,'image',['catchtap',51,'class',1,'data-cid',2,'src',3],[],e,s,gg)
_(o0,cAB)
var oBB=_n('view')
_rz(z,oBB,'class',55,e,s,gg)
_(o0,oBB)
var lCB=_n('view')
_rz(z,lCB,'class',56,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,57,e,s,gg)){aDB.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',58,e,s,gg)
_(aDB,eFB)
var bGB=_mz(z,'view',['catchtap',59,'class',1,'data-id',2,'data-type',3],[],e,s,gg)
var oHB=_oz(z,63,e,s,gg)
_(bGB,oHB)
_(aDB,bGB)
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,64,e,s,gg)){tEB.wxVkey=1
var xIB=_mz(z,'view',['catchtap',65,'class',1,'data-cid',2,'data-tag',3,'data-type',4],[],e,s,gg)
var oJB=_oz(z,70,e,s,gg)
_(xIB,oJB)
_(tEB,xIB)
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(o0,lCB)
_(b3,o0)
}
b3.wxXCkey=1
_(oD,e2)
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxml'] = [$gwx41_XC_2, './pages/hotVideo/components/commentReply/_comment-reply.wxml'];else __wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxml'] = $gwx41_XC_2( './pages/hotVideo/components/commentReply/_comment-reply.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/hotVideo/components/commentReply/_comment-reply.wxss'] = setCssToHead([[2,"./pages/hotVideo/components/commentReply/_comment-reply.wxss"]],undefined,{path:"./pages/hotVideo/components/commentReply/_comment-reply.wxss"});
}$gwx41_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_3 || [];
function gz$gwx41_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onPullDownRefresh'])
Z([3,'listScrollBottom'])
Z([3,'scroll-block panel-content'])
Z([[7],[3,'isRefresh']])
Z([3,'true'])
Z([3,'panel-scroll'])
Z([3,'videoItem'])
Z([[7],[3,'videos']])
Z([3,'index'])
Z([3,'gotoPlay'])
Z([3,'hot-item'])
Z([[6],[[7],[3,'videoItem']],[3,'id']])
Z([3,'img img-photo-stats scroll-view-stats'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'videoItem']],[3,'image']],[3,'url']])
Z([[2,'&&'],[[6],[[7],[3,'videoItem']],[3,'tag']],[[6],[[6],[[7],[3,'videoItem']],[3,'tag']],[3,'content']]])
Z([3,'tag'])
Z([3,'tag-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/42d999255a4d99420cebb581f4c0b54d.png'])
Z([3,'tag-text'])
Z([a,[[6],[[6],[[7],[3,'videoItem']],[3,'tag']],[3,'content']]])
Z([3,'play'])
Z([3,'https://obj.pipi.cn/festatic/common/image/90d1878aaf92cfa019b2297002fe8491.png'])
Z([[6],[[7],[3,'videoItem']],[3,'approve']])
Z([3,'approve-mask'])
Z(z[23])
Z([3,'approve'])
Z([3,'approve-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/74eb91f349180fd505e07fc75566165c.png'])
Z([3,'approve-num'])
Z([a,[[6],[[7],[3,'videoItem']],[3,'approve']],[[6],[[7],[3,'videoItem']],[3,'unit']]])
Z([[6],[[7],[3,'paging']],[3,'hasMore']])
Z([3,'load-more'])
Z([3,'上拉加载更多～'])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_3=true;
var x=['./pages/hotVideo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_3_1()
var oVB=e_[x[0]].j
var xWB=_mz(z,'scroll-view',['refresherEnabled',-1,'bindrefresherrefresh',0,'bindscrolltolower',1,'class',1,'refresherTriggered',2,'scrollY',3],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',5,e,s,gg)
var cZB=_v()
_(fYB,cZB)
var h1B=function(c3B,o2B,o4B,gg){
var a6B=_mz(z,'view',['bindtap',9,'class',1,'data-video-id',2],[],c3B,o2B,gg)
var o0B=_mz(z,'image',['class',12,'mode',1,'src',2],[],c3B,o2B,gg)
_(a6B,o0B)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,15,c3B,o2B,gg)){t7B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',16,c3B,o2B,gg)
var oBC=_mz(z,'image',['class',17,'src',1],[],c3B,o2B,gg)
_(xAC,oBC)
var fCC=_n('text')
_rz(z,fCC,'class',19,c3B,o2B,gg)
var cDC=_oz(z,20,c3B,o2B,gg)
_(fCC,cDC)
_(xAC,fCC)
_(t7B,xAC)
}
var hEC=_mz(z,'image',['class',21,'src',1],[],c3B,o2B,gg)
_(a6B,hEC)
var e8B=_v()
_(a6B,e8B)
if(_oz(z,23,c3B,o2B,gg)){e8B.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',24,c3B,o2B,gg)
_(e8B,oFC)
}
var b9B=_v()
_(a6B,b9B)
if(_oz(z,25,c3B,o2B,gg)){b9B.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',26,c3B,o2B,gg)
var oHC=_mz(z,'image',['class',27,'src',1],[],c3B,o2B,gg)
_(cGC,oHC)
var lIC=_n('text')
_rz(z,lIC,'class',29,c3B,o2B,gg)
var aJC=_oz(z,30,c3B,o2B,gg)
_(lIC,aJC)
_(cGC,lIC)
_(b9B,cGC)
}
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
_(o4B,a6B)
return o4B
}
cZB.wxXCkey=2
_2z(z,7,h1B,e,s,gg,cZB,'videoItem','index','index')
_(xWB,fYB)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,31,e,s,gg)){oXB.wxVkey=1
var tKC=_n('view')
_rz(z,tKC,'class',32,e,s,gg)
var eLC=_oz(z,33,e,s,gg)
_(tKC,eLC)
_(oXB,tKC)
}
oXB.wxXCkey=1
_(r,xWB)
_ic(x[1],e_,x[0],e,s,r,gg);
oVB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/index.wxml'] = [$gwx41_XC_3, './pages/hotVideo/index.wxml'];else __wxAppCode__['pages/hotVideo/index.wxml'] = $gwx41_XC_3( './pages/hotVideo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/hotVideo/index.wxss'] = setCssToHead([".",[1],"panel-content{height:100vh;padding:0}\n.",[1],"panel-content .",[1],"panel-scroll{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:flex-start;justify-content:flex-start;padding:",[0,15],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item{border-radius:",[0,12],";-webkit-flex-shrink:0;flex-shrink:0;height:",[0,360],";margin:",[0,8],";overflow:hidden;position:relative;width:",[0,224],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"img{height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"tag{-webkit-align-items:center;align-items:center;background-image:linear-gradient(107deg,#ff274c,#f03d37);border-radius:",[0,6],";display:-webkit-flex;display:flex;height:",[0,32],";left:",[0,6],";position:absolute;top:",[0,6],";width:",[0,100],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"tag .",[1],"tag-icon{height:",[0,24],";margin:",[0,4],";width:",[0,24],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"tag .",[1],"tag-text{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;letter-spacing:0}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"play{height:",[0,50],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,50],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"approve-mask{background-image:linear-gradient(180deg,transparent,rgba(0,0,0,.88));border-radius:0 0 ",[0,12]," ",[0,12],";bottom:0;height:",[0,88],";left:0;position:absolute;width:100%}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"approve{-webkit-align-items:center;align-items:center;bottom:",[0,14],";display:-webkit-flex;display:flex;position:absolute;right:",[0,12],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"approve .",[1],"approve-icon{height:",[0,28],";margin-right:",[0,4],";width:",[0,28],"}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"hot-item .",[1],"approve .",[1],"approve-num{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;letter-spacing:0}\n.",[1],"panel-content .",[1],"panel-scroll .",[1],"more{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.4);border-radius:",[0,6],";color:hsla(0,0%,100%,.6);font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,360],";letter-spacing:",[0,5],";text-align:center;width:",[0,67.5],";-webkit-writing-mode:vertical-lr;writing-mode:vertical-lr}\n",],undefined,{path:"./pages/hotVideo/index.wxss"});
}$gwx41_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_4 || [];
function gz$gwx41_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']]])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigation']],[3,'navigationBgColor']])
Z([1,false])
Z([[6],[[7],[3,'navigation']],[3,'navigationText']])
Z([a,[3,'color: '],z[0][2],[3,';']])
Z([3,'swipeFinish'])
Z([3,'bindSwipe'])
Z([3,'doubleTap'])
Z([3,'video-swiper'])
Z([[7],[3,'curVideoIndex']])
Z([3,'300'])
Z([[7],[3,'hotVideos']])
Z([3,'id_index'])
Z([3,'swiper-item'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'video-wrapper'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'index']],[[7],[3,'curVideoIndex']]],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[7],[3,'curVideoIndex']],[1,1]]]],[[2,'=='],[[7],[3,'index']],[[2,'+'],[[7],[3,'curVideoIndex']],[1,1]]]])
Z([[2,'=='],[[7],[3,'curVideoIndex']],[[7],[3,'index']]])
Z([3,'onTimeUpdate'])
Z([3,'video'])
Z(z[3])
Z([[2,'+'],[1,'video_'],[[7],[3,'index']]])
Z([[7],[3,'isMuted']])
Z(z[3])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'url']],[[6],[[7],[3,'item']],[3,'videoUrl']]])
Z([3,'info-area'])
Z([3,'info-wrapper'])
Z(z[23])
Z([3,'openSound'])
Z([3,'sound-btn'])
Z([3,'sound-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/c43f5074d267fe2f585ac3d334991a73.png'])
Z([3,'silent'])
Z([3,'已静音'])
Z([3,'split-line'])
Z([3,'open'])
Z([3,'开启声音'])
Z([[6],[[7],[3,'item']],[3,'movie']])
Z([3,'viewMovieDetail'])
Z([3,'related-movie'])
Z([[6],[[7],[3,'item']],[3,'movieId']])
Z([3,'icon'])
Z([[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'image']])
Z([3,'movie-info'])
Z([3,'movie-name'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'movieName']],[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'name']]]])
Z([3,'movie-data'])
Z([[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'score']])
Z([3,'label'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'scoreLabel']]])
Z([3,'value'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'score']]])
Z(z[51])
Z([3,'margin-left: 0'])
Z([3,'暂无猫眼评分'])
Z([[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'showStateButton']])
Z([3,'buyTicket'])
Z([3,'movie-btn'])
Z(z[41])
Z([a,[3,'background-color: '],[[2,'+'],[[6],[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'showStateButton']],[3,'color']],[1,'!important']]])
Z([a,[[6],[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'showStateButton']],[3,'content']]])
Z([3,'wantToWatch'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'wishst']],[1,'movie-btn-watched'],[1,'movie-btn']])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'movie']],[3,'wishst']],[1,'已想看'],[1,'想看']]])
Z(z[38])
Z([3,'disableClick'])
Z([3,'video-info'])
Z([3,'title'])
Z([a,[3,'@'],[[6],[[6],[[7],[3,'item']],[3,'userModel']],[3,'nickName']]])
Z([3,'second-title'])
Z([a,[[6],[[7],[3,'item']],[3,'tl']]])
Z([3,'interact-wrapper'])
Z(z[66])
Z([3,'avatar'])
Z([3,'avatar-icon'])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'userModel']],[3,'avatarUrl']],[[7],[3,'DEFAULT_AVATAR']]])
Z([3,'bindApprove'])
Z([3,'approve'])
Z([3,'interact-icon'])
Z([3,'interact-icon-img'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isApprove']],[1,'https://obj.pipi.cn/festatic/common/image/a72918da105f3b2a6f792aa3c253d552.png'],[1,'https://obj.pipi.cn/festatic/common/image/92dd146dfb19c56a4102ea8cf2d716e1.png']])
Z([3,'count'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'approveCount']],[1,'点赞']]])
Z([3,'bindComment'])
Z([3,'comment'])
Z(z[79])
Z(z[80])
Z([3,'https://obj.pipi.cn/festatic/common/image/a5753476b40007c994c955d8d8414880.png'])
Z(z[82])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'comment']],[1,'评论']]])
Z([3,'share'])
Z(z[91])
Z(z[79])
Z(z[80])
Z([3,'https://obj.pipi.cn/festatic/common/image/f0d0c29b3441cc3aca3d3a3cced24d07.png'])
Z(z[82])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'wxShareCount']],[1,'分享']]])
Z([3,'progress-bar'])
Z([a,[3,'width: '],[[7],[3,'progress']],[3,'%']])
Z([[2,'!'],[[7],[3,'isPlaying']]])
Z([3,'play-icon'])
Z([3,'https://obj.pipi.cn/festatic/common/image/3e5d506eded1d8c2e6148a91f351afce.png'])
Z([a,[3,'approve-img '],[[2,'?:'],[[7],[3,'animation']],[1,'animation-icon'],[1,'']]])
Z([3,'https://p1.meituan.net/scarlett/693334761482eac2e2b4c2edb6bb401b1161.png'])
Z([3,'commentBottomModal'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNeedScroll']])
Z([[7],[3,'movieId']])
Z([[7],[3,'curVideoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_4=true;
var x=['./pages/hotVideo/play.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_4_1()
var oNC=e_[x[0]].j
var xOC=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',0,'id',1,'navBgColor',1,'navBgImage',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,xOC)
var oPC=_mz(z,'swiper',['vertical',-1,'bindanimationfinish',6,'bindchange',1,'bindtap',2,'class',3,'current',4,'duration',5],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_mz(z,'swiper-item',['class',14,'itemId',1],[],oTC,hSC,gg)
var aXC=_n('view')
_rz(z,aXC,'class',16,oTC,hSC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,17,oTC,hSC,gg)){tYC.wxVkey=1
var eZC=_mz(z,'video',['loop',-1,'autoplay',18,'bindtimeupdate',1,'class',2,'controls',3,'id',4,'muted',5,'showCenterPlayBtn',6,'src',7],[],oTC,hSC,gg)
var o2C=_n('view')
_rz(z,o2C,'class',26,oTC,hSC,gg)
var x3C=_n('view')
_rz(z,x3C,'class',27,oTC,hSC,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,28,oTC,hSC,gg)){o4C.wxVkey=1
var h7C=_mz(z,'view',['catchtap',29,'class',1],[],oTC,hSC,gg)
var o8C=_mz(z,'image',['class',31,'src',1],[],oTC,hSC,gg)
_(h7C,o8C)
var c9C=_n('text')
_rz(z,c9C,'class',33,oTC,hSC,gg)
var o0C=_oz(z,34,oTC,hSC,gg)
_(c9C,o0C)
_(h7C,c9C)
var lAD=_n('view')
_rz(z,lAD,'class',35,oTC,hSC,gg)
_(h7C,lAD)
var aBD=_n('text')
_rz(z,aBD,'class',36,oTC,hSC,gg)
var tCD=_oz(z,37,oTC,hSC,gg)
_(aBD,tCD)
_(h7C,aBD)
_(o4C,h7C)
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,38,oTC,hSC,gg)){f5C.wxVkey=1
var eDD=_mz(z,'view',['catchtap',39,'class',1,'data-movie-id',2],[],oTC,hSC,gg)
var oFD=_mz(z,'image',['class',42,'src',1],[],oTC,hSC,gg)
_(eDD,oFD)
var xGD=_n('view')
_rz(z,xGD,'class',44,oTC,hSC,gg)
var oHD=_n('view')
_rz(z,oHD,'class',45,oTC,hSC,gg)
var fID=_oz(z,46,oTC,hSC,gg)
_(oHD,fID)
_(xGD,oHD)
var cJD=_n('view')
_rz(z,cJD,'class',47,oTC,hSC,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,48,oTC,hSC,gg)){hKD.wxVkey=1
var oLD=_n('text')
_rz(z,oLD,'class',49,oTC,hSC,gg)
var cMD=_oz(z,50,oTC,hSC,gg)
_(oLD,cMD)
_(hKD,oLD)
var oND=_n('text')
_rz(z,oND,'class',51,oTC,hSC,gg)
var lOD=_oz(z,52,oTC,hSC,gg)
_(oND,lOD)
_(hKD,oND)
}
else{hKD.wxVkey=2
var aPD=_mz(z,'text',['class',53,'style',1],[],oTC,hSC,gg)
var tQD=_oz(z,55,oTC,hSC,gg)
_(aPD,tQD)
_(hKD,aPD)
}
hKD.wxXCkey=1
_(xGD,cJD)
_(eDD,xGD)
var bED=_v()
_(eDD,bED)
if(_oz(z,56,oTC,hSC,gg)){bED.wxVkey=1
var eRD=_mz(z,'Button',['catchtap',57,'class',1,'data-movie-id',2,'style',3],[],oTC,hSC,gg)
var bSD=_oz(z,61,oTC,hSC,gg)
_(eRD,bSD)
_(bED,eRD)
}
else{bED.wxVkey=2
var oTD=_mz(z,'Button',['catchtap',62,'class',1],[],oTC,hSC,gg)
var xUD=_oz(z,64,oTC,hSC,gg)
_(oTD,xUD)
_(bED,oTD)
}
bED.wxXCkey=1
_(f5C,eDD)
}
var c6C=_v()
_(x3C,c6C)
if(_oz(z,65,oTC,hSC,gg)){c6C.wxVkey=1
var oVD=_mz(z,'view',['catchtap',66,'class',1],[],oTC,hSC,gg)
var fWD=_n('text')
_rz(z,fWD,'class',68,oTC,hSC,gg)
var cXD=_oz(z,69,oTC,hSC,gg)
_(fWD,cXD)
_(oVD,fWD)
var hYD=_n('text')
_rz(z,hYD,'class',70,oTC,hSC,gg)
var oZD=_oz(z,71,oTC,hSC,gg)
_(hYD,oZD)
_(oVD,hYD)
_(c6C,oVD)
}
o4C.wxXCkey=1
f5C.wxXCkey=1
c6C.wxXCkey=1
_(o2C,x3C)
var c1D=_n('view')
_rz(z,c1D,'class',72,oTC,hSC,gg)
var o2D=_mz(z,'view',['catchtap',73,'class',1],[],oTC,hSC,gg)
var l3D=_mz(z,'image',['class',75,'src',1],[],oTC,hSC,gg)
_(o2D,l3D)
_(c1D,o2D)
var a4D=_mz(z,'view',['catchtap',77,'class',1],[],oTC,hSC,gg)
var t5D=_n('view')
_rz(z,t5D,'class',79,oTC,hSC,gg)
var e6D=_mz(z,'image',['class',80,'src',1],[],oTC,hSC,gg)
_(t5D,e6D)
_(a4D,t5D)
var b7D=_n('text')
_rz(z,b7D,'class',82,oTC,hSC,gg)
var o8D=_oz(z,83,oTC,hSC,gg)
_(b7D,o8D)
_(a4D,b7D)
_(c1D,a4D)
var x9D=_mz(z,'view',['catchtap',84,'class',1],[],oTC,hSC,gg)
var o0D=_n('view')
_rz(z,o0D,'class',86,oTC,hSC,gg)
var fAE=_mz(z,'image',['class',87,'src',1],[],oTC,hSC,gg)
_(o0D,fAE)
_(x9D,o0D)
var cBE=_n('text')
_rz(z,cBE,'class',89,oTC,hSC,gg)
var hCE=_oz(z,90,oTC,hSC,gg)
_(cBE,hCE)
_(x9D,cBE)
_(c1D,x9D)
var oDE=_mz(z,'button',['class',91,'openType',1],[],oTC,hSC,gg)
var cEE=_n('view')
_rz(z,cEE,'class',93,oTC,hSC,gg)
var oFE=_mz(z,'image',['class',94,'src',1],[],oTC,hSC,gg)
_(cEE,oFE)
_(oDE,cEE)
var lGE=_n('text')
_rz(z,lGE,'class',96,oTC,hSC,gg)
var aHE=_oz(z,97,oTC,hSC,gg)
_(lGE,aHE)
_(oDE,lGE)
_(c1D,oDE)
_(o2C,c1D)
_(eZC,o2C)
var tIE=_mz(z,'view',['class',98,'style',1],[],oTC,hSC,gg)
_(eZC,tIE)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,100,oTC,hSC,gg)){b1C.wxVkey=1
var eJE=_mz(z,'image',['class',101,'src',1],[],oTC,hSC,gg)
_(b1C,eJE)
}
b1C.wxXCkey=1
_(tYC,eZC)
}
tYC.wxXCkey=1
_(lWC,aXC)
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=2
_2z(z,12,cRC,e,s,gg,fQC,'item','index','id_index')
_(r,oPC)
var bKE=_mz(z,'image',['class',103,'src',1],[],e,s,gg)
_(r,bKE)
var oLE=_mz(z,'comment-modal',['id',105,'isLogin',1,'isNeedScroll',2,'movieId',3,'videoId',4],[],e,s,gg)
_(r,oLE)
_ic(x[1],e_,x[0],e,s,r,gg);
oNC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/play.wxml'] = [$gwx41_XC_4, './pages/hotVideo/play.wxml'];else __wxAppCode__['pages/hotVideo/play.wxml'] = $gwx41_XC_4( './pages/hotVideo/play.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/hotVideo/play.wxss'] = setCssToHead([".",[1],"custom-navigation-class{height:0!important;padding-top:0!important}\n.",[1],"video-swiper{height:100vh;left:0;position:fixed;top:0;width:100vw}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper{background:#000;box-sizing:border-box;height:100vh;padding-bottom:calc(env(safe-area-inset-bottom) + ",[0,50],");position:relative;width:100vw}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"video{height:calc(100vh - constant(safe-area-inset-bottom) - ",[0,50],");height:calc(100vh - env(safe-area-inset-bottom) - ",[0,50],");position:absolute;top:0;width:100%;z-index:1}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"info-area{background-image:linear-gradient(180deg,transparent,#000);bottom:",[0,40],";height:",[0,406],";position:absolute;width:100%;z-index:9}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper{bottom:0;position:absolute;right:",[0,30],";width:",[0,96],";z-index:99}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"interact-icon{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,96],";-webkit-justify-content:center;justify-content:center;width:",[0,96],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"interact-icon-img{height:100%;width:100%}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"count{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,36],";letter-spacing:0;margin-top:",[0,8],";text-align:center;text-shadow:0 0 3px rgba(0,0,0,.5);width:100%}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"avatar{border:",[0,2]," solid hsla(0,0%,100%,.8);border-radius:50%;box-sizing:border-box;height:",[0,96],";margin-bottom:",[0,52],";overflow:hidden;width:",[0,96],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"avatar-icon{height:100%;width:100%}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"approve,.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"comment{line-height:",[0,36],";margin-bottom:",[0,28],";text-align:center}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"interact-wrapper .",[1],"share{background:0 0!important;padding:0;text-align:center}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"progress-bar{background:hsla(0,0%,100%,.2);bottom:0;height:",[0,4],";position:absolute;z-index:99}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"play-icon{height:",[0,144],";left:50%;margin-left:",[0,-72],";margin-top:",[0,-72],";position:absolute;top:50%;width:",[0,144],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"deleted{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"deleted .",[1],"image{height:",[0,200],";margin-bottom:",[0,22],";width:",[0,200],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"video-wrapper .",[1],"deleted .",[1],"text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;letter-spacing:",[0,-.72],";text-align:center}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper{bottom:0;left:",[0,30],";position:absolute;z-index:99}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"sound-btn{-webkit-align-items:center;align-items:center;background:rgba(34,34,34,.6);border-radius:",[0,12],";box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,72],";-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,24],";padding:",[0,18]," ",[0,30],";width:",[0,330],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"sound-btn .",[1],"sound-icon{height:",[0,32],";width:",[0,32],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"sound-btn .",[1],"silent{color:hsla(0,0%,100%,.8);font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"sound-btn .",[1],"split-line{background:hsla(0,0%,100%,.2);height:",[0,24],";width:",[0,1],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"sound-btn .",[1],"open{color:hsla(0,0%,100%,.9);font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:0}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie{-webkit-align-items:center;align-items:center;background:rgba(34,34,34,.6);border-radius:",[0,12],";display:-webkit-flex;display:flex;height:",[0,96],";margin-bottom:",[0,24],";width:",[0,420],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"icon{border-radius:",[0,4],";height:",[0,84],";margin-left:",[0,6],";opacity:.8;width:",[0,60],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"movie-info{margin-left:",[0,12],";margin-right:",[0,16],";width:",[0,208],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"movie-name{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,36],";letter-spacing:0;line-height:",[0,36],";margin-bottom:",[0,4],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"movie-data{color:#ffa016;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,32],";letter-spacing:0;line-height:",[0,32],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"label{color:#fff;opacity:.7}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"movie-btn,.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"movie-btn-watched{border-radius:",[0,200],";font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,54],";letter-spacing:",[0,2],";line-height:",[0,54],";margin:0;padding:0;text-align:center;width:",[0,102],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"related-movie .",[1],"movie-btn-watched{background:hsla(0,0%,100%,.2)!important;color:hsla(0,0%,100%,.6)!important}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"video-info{width:",[0,564],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"video-info .",[1],"title{-webkit-line-clamp:1;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;margin-bottom:",[0,24],"}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"video-info .",[1],"second-title,.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"video-info .",[1],"title{-webkit-box-orient:vertical;color:#fff;display:-webkit-box;letter-spacing:0;line-height:",[0,48],";overflow:hidden;text-overflow:ellipsis;text-shadow:0 0 ",[0,6]," rgba(0,0,0,.3)}\n.",[1],"video-swiper .",[1],"swiper-item .",[1],"info-wrapper .",[1],"video-info .",[1],"second-title{-webkit-line-clamp:2;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400}\n.",[1],"video-deleted{position:absolute}\n.",[1],"approve-img{display:none;height:",[0,120],";left:50%;margin-left:",[0,-60],";margin-top:",[0,-60],";position:fixed;top:50%;width:",[0,120],"}\n.",[1],"animation-icon{-webkit-animation:approve-keyframes .6s ease-out;animation:approve-keyframes .6s ease-out;display:block}\n@-webkit-keyframes approve-keyframes{0%{-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n60%{-webkit-transform:rotate(-30deg);transform:rotate(-30deg);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n100%{opacity:1;-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n}@keyframes approve-keyframes{0%{-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n60%{-webkit-transform:rotate(-30deg);transform:rotate(-30deg);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n100%{opacity:1;-webkit-transform:rotate(0);transform:rotate(0);-webkit-transform-origin:0 100%;transform-origin:0 100%}\n}",],undefined,{path:"./pages/hotVideo/play.wxss"});
}