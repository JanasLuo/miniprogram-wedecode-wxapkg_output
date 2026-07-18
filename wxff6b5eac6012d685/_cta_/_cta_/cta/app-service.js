var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['cta/pages/agreement/agreement.json'] = {"navigationBarTitleText":"注册须知","usingComponents":{}};
		__wxAppCode__['cta/pages/associationNotice/associationNotice.json'] = {"usingComponents":{},"navigationBarTitleText":"协会通知","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/cityRanking/cityRanking.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationBarTitleText":"城市之星排行榜","navigationStyle":"custom","navigationBarTextStyle":"black","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/coursesignup/coursesignup.json'] = {"navigationBarTitleText":"课程报名","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['cta/pages/ctjMemberInfo/ctjMemberInfo.json'] = {"navigationBarTitleText":"CTJ运动员","usingComponents":{}};
		__wxAppCode__['cta/pages/ctjTourList/ctjTourList.json'] = {"usingComponents":{}};
		__wxAppCode__['cta/pages/form/form.json'] = {"usingComponents":{},"navigationBarTitleText":"赛事计划"};
		__wxAppCode__['cta/pages/gloryRank/gloryRank.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationBarTitleText":"趣味赛荣誉等级","navigationStyle":"custom","navigationBarTextStyle":"black","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/honourRanking/honourRanking.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationBarTitleText":"趣味赛荣誉榜","navigationStyle":"custom","navigationBarTextStyle":"black","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/index/index.json'] = {"usingComponents":{},"backgroundTextStyle":"dark","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/inform/inform.json'] = {"usingComponents":{}};
		__wxAppCode__['cta/pages/learn/learn.json'] = {"navigationBarTitleText":"学习","backgroundTextStyle":"dark","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['cta/pages/mTActivityDetail/mTActivityDetail.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationBarTitleText":"活动详情","navigationStyle":"custom","navigationBarTextStyle":"black"};
		__wxAppCode__['cta/pages/membership/membership.json'] = {"usingComponents":{}};
		__wxAppCode__['cta/pages/miniEquip/miniEquip.json'] = {"usingComponents":{},"navigationBarTitleText":"装备"};
		__wxAppCode__['cta/pages/miniTennis/miniTennis.json'] = {"usingComponents":{},"navigationBarTitleText":"小网球赛事","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/miniTennisAthList/miniTennisAthList.json'] = {"usingComponents":{},"navigationBarTitleText":"小网球运动员列表"};
		__wxAppCode__['cta/pages/miniTennisRegistChild/miniTennisRegistChild.json'] = {"usingComponents":{},"navigationBarTitleText":"小网球运动员注册绑定"};
		__wxAppCode__['cta/pages/miniTrainingResults/miniTrainingResults.json'] = {"usingComponents":{},"navigationBarTitleText":"成绩记录"};
		__wxAppCode__['cta/pages/organizer/organizer.json'] = {"navigationBarTitleText":"申办单位信息","usingComponents":{}};
		__wxAppCode__['cta/pages/register/register.json'] = {"navigationBarTitleText":"用户注册","usingComponents":{}};
		__wxAppCode__['cta/pages/submitActivityRecords/submitActivityRecords.json'] = {"usingComponents":{},"navigationBarTitleText":"提交活动记录"};
		__wxAppCode__['cta/pages/tgBecomeUnits/tgBecomeUnits.json'] = {"usingComponents":{},"navigationBarTitleText":"成为推广单位"};
		__wxAppCode__['cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.json'] = {"usingComponents":{},"navigationBarTitleText":"申请为志愿者"};
		__wxAppCode__['cta/pages/tgCooperativeUnits/tgCooperativeUnits.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationStyle":"custom","navigationBarTextStyle":"white","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/tgVolunteers/tgVolunteers.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationStyle":"custom","navigationBarTextStyle":"white","enablePullDownRefresh":true};
		__wxAppCode__['cta/pages/train/train.json'] = {"navigationBarTitleText":"板式网球培训","backgroundTextStyle":"dark","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['cta/pages/unitDetail/unitDetail.json'] = {"usingComponents":{"navi":"/component/custom-navigation/custom-navigation"},"navigationStyle":"custom","navigationBarTextStyle":"white","enablePullDownRefresh":true};
	;var __WXML_DEP__=__WXML_DEP__||{};;var __LAZY_CODE_LOADING_CHUNK_MAP__=__LAZY_CODE_LOADING_CHUNK_MAP__||{};[['cta/chunk_0',['cta/pages/agreement/agreement',]],['cta/chunk_1',['cta/pages/associationNotice/associationNotice',]],['cta/chunk_10',['cta/pages/inform/inform',]],['cta/chunk_11',['cta/pages/learn/learn',]],['cta/chunk_12',['cta/pages/mTActivityDetail/mTActivityDetail',]],['cta/chunk_13',['cta/pages/membership/membership',]],['cta/chunk_14',['cta/pages/miniEquip/miniEquip',]],['cta/chunk_15',['cta/pages/miniTennis/miniTennis',]],['cta/chunk_16',['cta/pages/miniTennisAthList/miniTennisAthList',]],['cta/chunk_17',['cta/pages/miniTennisRegistChild/miniTennisRegistChild',]],['cta/chunk_18',['cta/pages/miniTrainingResults/miniTrainingResults',]],['cta/chunk_19',['cta/pages/organizer/organizer',]],['cta/chunk_2',['cta/pages/cityRanking/cityRanking',]],['cta/chunk_20',['cta/pages/register/register',]],['cta/chunk_21',['cta/pages/submitActivityRecords/submitActivityRecords',]],['cta/chunk_22',['cta/pages/tgBecomeUnits/tgBecomeUnits',]],['cta/chunk_23',['cta/pages/tgBecomeVolunteers/tgBecomeVolunteers',]],['cta/chunk_24',['cta/pages/tgCooperativeUnits/tgCooperativeUnits',]],['cta/chunk_25',['cta/pages/tgVolunteers/tgVolunteers',]],['cta/chunk_26',['cta/pages/train/train',]],['cta/chunk_27',['cta/pages/unitDetail/unitDetail',]],['cta/chunk_3',['cta/pages/coursesignup/coursesignup',]],['cta/chunk_4',['cta/pages/ctjMemberInfo/ctjMemberInfo',]],['cta/chunk_5',['cta/pages/ctjTourList/ctjTourList',]],['cta/chunk_6',['cta/pages/form/form',]],['cta/chunk_7',['cta/pages/gloryRank/gloryRank',]],['cta/chunk_8',['cta/pages/honourRanking/honourRanking',]],['cta/chunk_9',['cta/pages/index/index',]],].forEach(function(a){(a[1]||[]).forEach(function(b){__LAZY_CODE_LOADING_CHUNK_MAP__[b]=__LAZY_CODE_LOADING_CHUNK_MAP__[b]||a[0]||''});});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./cta/pages/ctjTourList/ctjTourList.wxml']={};
f_['./cta/pages/ctjTourList/ctjTourList.wxml']['tools'] =f_['./utils/capture.wxs'] || nv_require("p_./utils/capture.wxs");
f_['./cta/pages/ctjTourList/ctjTourList.wxml']['tools']();

f_['./cta/pages/index/index.wxml']={};
f_['./cta/pages/index/index.wxml']['tools'] =f_['./utils/capture.wxs'] || nv_require("p_./utils/capture.wxs");
f_['./cta/pages/index/index.wxml']['tools']();

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx8();$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'foot-wrap'])
Z([[2,'!='],[[7],[3,'type']],[1,'0']])
Z([3,'checkboxChange'])
Z([3,'weui-cell__hd weui-check__hd_in-checkbox'])
Z([[2,'!'],[[7],[3,'checked']]])
Z([[7],[3,'checked']])
Z(z[1])
Z([[2,'=='],[[7],[3,'type']],[1,'0']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./cta/pages/agreement/agreement.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var cF=_n('checkbox-group')
_rz(z,cF,'bindchange',2,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',3,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,4,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,5,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(cF,hG)
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/agreement/agreement.wxml'] = [$gwx8_XC_0, './cta/pages/agreement/agreement.wxml'];else __wxAppCode__['cta/pages/agreement/agreement.wxml'] = $gwx8_XC_0( './cta/pages/agreement/agreement.wxml' );
	;__wxRoute = "cta/pages/agreement/agreement";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/agreement/agreement.js";define("cta/pages/agreement/agreement.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/util");Page({data:{agreementText:"",msg:"已阅读，并同意协议内容",value:0,partnerId:"",checked:!1},checkboxChange:function(e){var t=this.data.checked,a=e.detail.value,n=this.data.value;console.log(a),t=!t,this.setData({value:n,checked:t})},next:function(e){this.data.checked?wx.navigateTo({url:"../register/register?type=register&partnerId="+this.data.partnerId+"&clubName="+this.data.clubName}):wx.showModal({title:"提示",content:"请勾选同意协议内容",showCancel:!1,success:function(e){e.confirm||e.cancel}})},close:function(e){wx.navigateBack({})},onLoad:function(a){var n=this,o=a.partnerId,c=a.clubName;t.requestGet(e.globalData.url+"xqwl-competition/api/tourpartnerinfo/getTourPartnerById",{id:o},(function(e){console.log(e);var t=e.data.data;n.setData({partnerId:o,clubName:c,agreementText:t.memberAgreement})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/agreement/agreement.js'});require("cta/pages/agreement/agreement.js");$gwx8_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
function gz$gwx8_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_1=true;
var x=['./cta/pages/associationNotice/associationNotice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/associationNotice/associationNotice.wxml'] = [$gwx8_XC_1, './cta/pages/associationNotice/associationNotice.wxml'];else __wxAppCode__['cta/pages/associationNotice/associationNotice.wxml'] = $gwx8_XC_1( './cta/pages/associationNotice/associationNotice.wxml' );
	;__wxRoute = "cta/pages/associationNotice/associationNotice";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/associationNotice/associationNotice.js";define("cta/pages/associationNotice/associationNotice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{searchStr:"",isSelAllDate:!0,startDate1:"2000-01-01",endDate1:"2100-12-31",currentDate:"2024-05-06",endDate2:"2100-12-31",dateShow1:"开始日期",dateShow2:"结束日期",current:1,hasMoreData:!0,list:[]},selDate:function(t){var a=t.currentTarget.dataset.type,e=t.detail.value;"start"==a?(this.setData({dateShow1:e}),"结束日期"!=this.data.dateShow2&&this.getDataList()):(this.setData({dateShow2:e,isSelAllDate:!1}),this.getDataList())},allDateBtnAction:function(){this.setData({isSelAllDate:!0,dateShow1:"开始日期",dateShow2:"结束日期"}),this.getDataList()},searchAction:function(t){console.log(t.detail.value),this.data.searchStr=t.detail.value,this.getDataList()},notStartDate:function(){t.showFaileAction("请先选择开始日期")},getDataList:function(){var e={current:this.data.current};"开始日期"!=this.data.dateShow1&&"结束日期"!=this.data.dateShow2&&(e.begin=this.data.dateShow1+" 00:00:00",e.end=this.data.dateShow2+" 23:59:59"),this.data.searchStr&&(e.title=this.data.searchStr);var i=this;console.log("参数====>",e),a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/miniNotice",e,(function(a){if(console.log("当前获取的数据==》",a),200==a.data.code){var e=a.data.data.records;1==i.data.current&&(i.data.list=[]);var o=i.data.list.concat(e);o.forEach((function(t,a){if(t.publishTime){var e=t.publishTime.split(" ");t.publishTimeFormat=e[0]}})),i.setData({list:o}),a.data.data.current===a.data.data.pages?i.data.hasMoreData=!1:a.data.data.current<a.data.data.pages&&(i.data.hasMoreData=!0)}else t.showFaileAction(a.data.msg)}))},loading:function(){wx.showLoading({title:"数据加载中"}),setTimeout((function(){wx.hideLoading()}),500)},selItemAction:function(t){var e=t.currentTarget.dataset.index,i=this.data.list[e];"TOUR"!==i.linkType?(a.post(getApp().globalData.url+"tp-base/api/profile/updateNotice",{id:i.id},(function(t){})),a.gotoLink(i.linkUrl,i.linkType,i.title,"")):wx.navigateTo({url:"/pages/xiaoxi/xiaoxi?item="+JSON.stringify(i)})},onLoad:function(a){this.setData({currentDate:t.getNowFormatDate()}),this.loading(),this.getDataList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/associationNotice/associationNotice.js'});require("cta/pages/associationNotice/associationNotice.js");$gwx8_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_2 || [];
function gz$gwx8_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTJ']])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']])
Z([3,'margin-top:80rpx;'])
Z(z[0])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'type']],[1,'1']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'type']],[1,'2']]])
Z(z[0])
Z(z[1])
Z([[2,'=='],[[7],[3,'type']],[1,'1']])
Z([[2,'=='],[[7],[3,'type']],[1,'2']])
Z(z[8])
Z(z[9])
Z([3,'true'])
Z([3,'news-content'])
Z([[7],[3,'agreeNormal']])
Z(z[14])
Z(z[14])
Z([3,'display:block;margin-bottom:50rpx;'])
Z([[7],[3,'orgNormal']])
Z([[7],[3,'gameNormal']])
Z([[7],[3,'showgame']])
Z([3,'width:50%;'])
Z(z[0])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'type']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'type']],[1,2]]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'SUBMIT']],[[2,'!='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'APPROVED']]])
Z([3,'display:flex;background:rgba(255, 255, 255,0.8);padding-bottom:40px;margin-top:60rpx;'])
Z(z[25])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'openFlag']],[[2,'!='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'SUBMIT']]],[[2,'!='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'APPROVED']]])
Z(z[13])
Z([[2,'=='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'SUBMIT']])
Z([[2,'=='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'REJECTED']])
Z([[2,'=='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'APPROVED']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_2=true;
var x=['./cta/pages/inform/inform.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_2_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(r,tM)
if(_oz(z,1,e,s,gg)){tM.wxVkey=1
}
var eN=_n('scroll-view')
_rz(z,eN,'style',2,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,3,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,4,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(eN,xQ)
if(_oz(z,5,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(eN,oR)
if(_oz(z,6,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(eN,fS)
if(_oz(z,7,e,s,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
if(_oz(z,8,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,9,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,10,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,11,e,s,gg)){cW.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
}
var oX=_n('scroll-view')
_rz(z,oX,'scrollY',12,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',13,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,14,e,s,gg)){aZ.wxVkey=1
}
var t1=_v()
_(lY,t1)
if(_oz(z,15,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(lY,e2)
if(_oz(z,16,e,s,gg)){e2.wxVkey=1
}
aZ.wxXCkey=1
t1.wxXCkey=1
e2.wxXCkey=1
_(oX,lY)
var b3=_n('view')
_rz(z,b3,'style',17,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,18,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,19,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(b3,o6)
if(_oz(z,20,e,s,gg)){o6.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
_(oX,b3)
var f7=_n('view')
var h9=_n('view')
_rz(z,h9,'style',21,e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,22,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(h9,cAB)
if(_oz(z,23,e,s,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(h9,oBB)
if(_oz(z,24,e,s,gg)){oBB.wxVkey=1
}
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
_(f7,h9)
var c8=_v()
_(f7,c8)
if(_oz(z,25,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
_(oX,f7)
_(eN,oX)
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(r,eN)
var lCB=_n('view')
_rz(z,lCB,'style',26,e,s,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,27,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,28,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(r,lCB)
var eFB=_n('view')
_rz(z,eFB,'class',29,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,30,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,31,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,32,e,s,gg)){xIB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
_(r,eFB)
aL.wxXCkey=1
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/inform/inform.wxml'] = [$gwx8_XC_2, './cta/pages/inform/inform.wxml'];else __wxAppCode__['cta/pages/inform/inform.wxml'] = $gwx8_XC_2( './cta/pages/inform/inform.wxml' );
	;__wxRoute = "cta/pages/inform/inform";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/inform/inform.js";define("cta/pages/inform/inform.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),a=getApp(),e=(require("../../../utils/util3"),require("../../../utils/util"));Page({data:{editkey:null,orgShowText:"填写申请单位信息",commitmentUrl:null,planUrl:null,orgNormal:!1,gameNormal:!1,agreeNormal:!1,actionlist:[],list:[],lstStopNumber:["1","2","3","4","5","6","7","8"],tourmentApply:{},cbt1:!1,cbt2:!1,cbt3:!1,showgame:!0,showgamebtn:!1,orginfo:!1,btnSubmitDisable:!0,id:null,openFlag:!0,submitAll:!0},getOrg:function(){var t=this;e.requestGet(a.globalData.url+"tp-base/api/organizerinfo/checkdetail",{wxOpenid:wx.getStorageSync("openId"),partnerId:t.data.partnerId},(function(o){if(200==o.data.code){var n=o.data.data;n&&n.id&&n.orgName&&e.requestGet(a.globalData.url+"tp-base/api/ctjtournamentapplyinfo/getApplyAndPlanByOrganizerId",{organizerId:n.id,partnerId:t.data.partnerId,type:t.data.type},(function(a){if(console.log("data",a),200!=a.statusCode);else{if(!a.data)return t.setData({openFlag:!1}),void wx.showModal({title:"申办已截止。",showCancel:!1,complete:function(t){}});var e=a.data.stopCount,o=t.data.commitmentUrl,n=t.data.planUrl;t.setData({eMail:a.data.eMail,id:a.data.id,openFlag:!0,appid:a.data.id,chargePerson:a.data.chargePerson,chargePhone:a.data.chargePhone,planUrl:n||a.data.planUrl,commitmentUrl:o||a.data.commitmentUrl,applyVo:a.data,stepCountIndex:e})}})),t.setData({orginfo:!0,organizerInfo:n,orgShowText:"修改申请单位信息"})}}))},cb1:function(t){"cb1"==t.detail.value?(this.setData({cbt1:!0}),this.setData({agreeNormal:!1}),wx.setStorageSync("cbtk1",!0)):(this.setData({cbt1:!1}),wx.removeStorage({key:"cbtk1"})),this.cb()},cb2:function(t){"cb2"==t.detail.value?(this.setData({cbt2:!0}),this.setData({agreeNormal:!1}),wx.setStorageSync("cbtk2",!0)):(this.setData({cbt2:!1}),wx.removeStorage({key:"cbtk2"})),this.cb()},cb3:function(t){"cb3"==t.detail.value?(this.setData({cbt3:!0}),this.setData({agreeNormal:!1}),wx.setStorageSync("cbtk3",!0)):(this.setData({cbt3:!1}),wx.removeStorage({key:"cbtk3"})),this.cb()},cb:function(){},goadd:function(){var t=this;if(this.setData({orgNormal:!1}),1==this.data.orginfo){var a="/cta/pages/organizer/organizer?partnerId="+this.data.partnerId;return!this.data.applyVo||"SUBMIT"!=this.data.applyVo.currentStatus&&"APPROVED"!=this.data.applyVo.currentStatus||(a+="&readonly=Y"),void wx.navigateTo({url:a})}var e=this;wx.showModal({title:"已纳入的承办单位请输入名称，否则点新申请。",cancelText:"新申请",content:"",editable:!0,complete:function(a){a.cancel&&wx.navigateTo({url:"/cta/pages/organizer/organizer?partnerId="+t.data.partnerId}),a.confirm&&e.rebind(a.content)}})},rebind:function(t){var o=this;e.requestGet(a.globalData.url+"tp-base/api/organizerinfo/rebind",{wxOpenid:wx.getStorageSync("openId"),partnerId:o.data.partnerId,orgName:t},(function(t){200==t.data.code?(wx.showModal({title:"已关联原申办单位。",content:"",showCancel:!1,complete:function(t){}}),o.setData({orginfo:!0}),o.getOrg()):wx.showModal({title:"未找到对应的机构，是否新增申请单位",content:"",complete:function(t){t.cancel,t.confirm&&wx.navigateTo({url:"/cta/pages/organizer/organizer?partnerId="+o.data.partnerId})}})}))},upLoadPic4plan:function(e){var o=this;o.setData({submitAll:!1}),o.data.applyVo&&"SUBMIT"==o.data.applyVo.currentStatus&&o.data.applyVo.planUrl?wx.previewImage({current:o.data.applyVo.planUrl,urls:o.data.applyVo.planUrl.split(",")}):wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(e){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:a.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=system",filePath:e.tempFiles[0].path,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){var a=JSON.parse(t.data);400===a.code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):(console.log("photodata.data.link ="+a.data.link),o.setData({planUrl:a.data.link,submitAll:!0}))}})}})},upLoadPic:function(e){var o=this;o.setData({submitAll:!1}),o.data.applyVo&&"SUBMIT"==o.data.applyVo.currentStatus&&o.data.applyVo.commitmentUrl?wx.previewImage({current:o.data.applyVo.commitmentUrl,urls:o.data.applyVo.commitmentUrl.split(",")}):wx.chooseImage({count:1,sizeType:["original","compressed"],sourceType:["album","camera"],success:function(e){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),wx.uploadFile({url:a.globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=system",filePath:e.tempFiles[0].path,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){var a=JSON.parse(t.data);400===a.code?wx.showToast({title:t.msg,icon:"none",duration:2e3}):o.setData({commitmentUrl:a.data.link,submitAll:!0})}})}})},goadd2:function(){var t=this;if(this.setData({gameNormal:!1}),this.data.openFlag)if(0!=this.data.orginfo){var a=this.data.tourmentApply,e="/cta/pages/form/form?partnerId="+this.data.partnerId+"&type="+this.data.type;a&&a.id&&(e="/cta/pages/form/form?partnerId="+this.data.partnerId+"&type="+this.data.type+"&id="+a.organizerId),!this.data.tourmentApply||"SUBMIT"!=this.data.tourmentApply.currentStatus&&"APPROVED"!=this.data.tourmentApply.currentStatus||(e+="&readonly=Y"),wx.navigateTo({url:e})}else wx.showModal({title:"请先提交申办单位信息",content:"",showCancel:!1,complete:function(a){t.setData({orgNormal:!0})}});else wx.showModal({title:"申办已截止。",showCancel:!1,complete:function(t){}})},showDoc:function(t){var a=t.currentTarget.dataset.index,o="";if("1"==a)o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTJ/DOC/01.pdf";else if("2"==a)o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTJ/DOC/02.pdf";else if("3"==a)o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTJ/DOC/03.pdf";else{if("4"==a)return void e.gotoTxc(145878);"ctap1"==a?o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTAP/DOC/ctap1.pdf":"ctap2"==a?o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTAP/DOC/ctap2.pdf":"ctap3"==a?o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTAP/DOC/ctap3.pdf":"ctap4"==a?o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTAP/DOC/ctap4.pdf":"ctap5"==a&&(o="https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTAP/DOC/ctap5.pdf")}e.gotoLink(o,"PDF","通知","sd")},change2submit:function(){var t=this,o=this;1==this.data.cbt1&&1==this.data.cbt2&&1==this.data.cbt3?0!=this.data.orginfo?this.data.applyVo&&0!=this.data.applyVo.planList.length?null!=this.data.commitmentUrl&&null!=this.data.planUrl&&""!=this.data.commitmentUrl&&""!=this.data.planUrl?o.data.submitAll?e.requestGet(a.globalData.url+"tp-base/api/ctjtournamentapplyprocess/change2submit",{wxOpenid:wx.getStorageSync("openId"),applyId:this.data.applyVo.id,planUrl:this.data.planUrl,commitmentUrl:this.data.commitmentUrl},(function(t){wx.showModal({title:"提示",content:"已提交申请，请等待审核。",showCancel:!1,complete:function(t){wx.removeStorage({key:"editkey"}),wx.removeStorage({key:"cbtk1"}),wx.removeStorage({key:"cbtk2"}),wx.removeStorage({key:"cbtk3"}),wx.redirectTo({url:"/pages/partnerHomepage/partnerHomepage?id="+o.data.partnerId+"&type=cta"})}})})):wx.showModal({title:"请等待文件上传完成后再提交",content:"",showCancel:!1,complete:function(t){}}):wx.showModal({title:"请先拍照上传赛事计划和承诺书",content:"",showCancel:!1,complete:function(t){}}):wx.showModal({title:"请先填写赛事计划",content:"",showCancel:!1,complete:function(a){t.setData({gameNormal:!0})}}):wx.showModal({title:"请先提交申办单位信息",content:"",showCancel:!1,complete:function(a){t.setData({orgNormal:!0})}}):wx.showModal({title:"请勾选已知晓",content:"",showCancel:!1,complete:function(t){o.setData({agreeNormal:!0})}})},onLoad:function(t){console.info(t);var e=t.partnerId,o=t.type;"undefined"==o&&(o="");var n=this;n.setData({partnerId:e,type:o}),wx.getStorageSync("openId")?n.setData({openId:wx.getStorageSync("openId")}):a.getOpenid().then((function(t){200==t.status?(n.setData({openId:wx.getStorageSync("openId")}),console.log("openId = ",n.data.openId)):console.log(t.data)}))},getList:function(){var t=this;e.requestGet(a.globalData.url+"tp-base/api/ctjtournamentapplyinfo/listByOpenId",{openId:wx.getStorageSync("openId")},(function(o){if(200==o.statusCode&&o.data&&o.data.length>0){var n=o.data[0];e.requestGet(a.globalData.url+"tp-base/api/ctjtournamentapplyinfo/detail",{id:n.id},(function(a){200==a.statusCode&&(console.log(a),a.data&&t.setData({list:o.data,tourmentApply:a.data.data,commitmentUrl:a.data.data.commitmentUrl,planUrl:a.data.data.planUrl}))}))}}))},onReady:function(){},onShow:function(t){this.getOrg();var a=wx.getStorageSync("cbtk1");console.info(a),1==a?this.setData({cbt1:!0}):this.setData({cbt1:!1}),1==wx.getStorageSync("cbtk2")?this.setData({cbt2:!0}):this.setData({cbt2:!1}),1==wx.getStorageSync("cbtk3")?this.setData({cbt3:!0}):this.setData({cbt3:!1});var e=wx.getStorageSync("editkey");null!=e&&""!=e&&this.setData({editkey:e})},onHide:function(){},onUnload:function(){wx.removeStorageSync("cbtk1"),wx.removeStorageSync("cbtk2"),wx.removeStorageSync("cbtk3")},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},edit:function(t){var a=this.data.tourmentApply;a.currentStatus="DRAFT",this.setData({tourmentApply:a})},cancel2submit:function(){wx.removeStorage({key:"editkey"}),wx.removeStorage({key:"cbtk1"}),wx.removeStorage({key:"cbtk2"}),wx.removeStorage({key:"cbtk3"}),wx.navigateTo({url:"/pages/partnerHomepage/partnerHomepage?id=CTJ&type=cta"})}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/inform/inform.js'});require("cta/pages/inform/inform.js");$gwx8_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_3 || [];
function gz$gwx8_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'courseRemark']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_3=true;
var x=['./cta/pages/learn/learn.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_3_1()
var fKB=_v()
_(r,fKB)
if(_oz(z,0,e,s,gg)){fKB.wxVkey=1
}
fKB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/learn/learn.wxml'] = [$gwx8_XC_3, './cta/pages/learn/learn.wxml'];else __wxAppCode__['cta/pages/learn/learn.wxml'] = $gwx8_XC_3( './cta/pages/learn/learn.wxml' );
	;__wxRoute = "cta/pages/learn/learn";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/learn/learn.js";define("cta/pages/learn/learn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{title:"",courseId:null,currentTime:null,duration:null,relationId:null,seekValue:null,statusName:null,classStatus:null,videoControls:!0,courseName:"",courseTeacher:"",courseDuration:"",courseUrl:""},onLoad:function(t){t.id&&this.setData({courseId:t.id}),this.getCourseAndRelationDetail()},onReady:function(){},onShow:function(){},onHide:function(){this.updateUserProgressAndStatus()},onUnload:function(){this.updateUserProgressAndStatus()},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},bindplay:function(t){console.log("点击开始播放");var a=t.currentTarget.id;if(this.videoContext=wx.createVideoContext(a),0===this.data.classStatus)return this.videoContext.stop(),void wx.showToast({title:"课程培训已结束",icon:"none",duration:3e3});null==this.data.currentTime&&null!=this.data.seekValue&&this.videoContext.seek(this.data.seekValue),this.updateUserProgressAndStatus(t)},bindtimeupdate:function(t){this.setData({currentTime:Math.floor(t.detail.currentTime)})},bindloadedmetadata:function(t){this.setData({duration:Math.floor(t.detail.duration)})},bindpause:function(t){console.log("暂停了"),this.updateUserProgressAndStatus(t)},bindended:function(t){console.log("播放结束"),this.updateUserProgressAndStatus(t)},updateUserProgressAndStatus:function(e){var s=this,o=wx.getStorageSync("openId");console.log("openId is "+o);var n={courseId:this.data.courseId,openId:o,progress:this.data.currentTime,duration:this.data.duration,id:this.data.relationId};a.post(t.globalData.url+"tp-base/api/traincourseuserrelation/submit",n,(function(t){200==t.data.code&&s.setData({relationId:t.data.data.id,statusName:t.data.data.statusName})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)},getCourseAndRelationDetail:function(e){var s=this;a.requestGet(t.globalData.url+"tp-base/api/traincourseuserrelation/detail",{openId:wx.getStorageSync("openId"),courseId:this.data.courseId},(function(t){null!=t.data.data.id&&s.setData({relationId:t.data.data.id,seekValue:t.data.data.progress,statusName:t.data.data.statusName,classStatus:t.data.data.classStatus,videoControls:0!==t.data.data.classStatus}),null!=t.data.data.trainCourse&&s.setData({courseName:t.data.data.trainCourse.name,courseTeacher:t.data.data.trainCourse.teacher,courseDuration:t.data.data.trainCourse.duration,courseUrl:t.data.data.trainCourse.url,courseRemark:t.data.data.trainCourse.remark})}))}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/learn/learn.js'});require("cta/pages/learn/learn.js");$gwx8_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_4 || [];
function gz$gwx8_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'=='],[[7],[3,'isFrom']],[1,'share']],[1,'/image/fdImg/back_home_b.png'],[1,'/image/fdImg/img_left_b.png']])
Z([3,'#fff'])
Z([3,'customBackAction'])
Z([1,true])
Z([3,'活动详情'])
Z([3,'#000'])
Z([[7],[3,'isShowNavi']])
Z([3,'detailContainer'])
Z([[6],[[7],[3,'param']],[3,'activityTypeList']])
Z([3,'index'])
Z([[2,'=='],[[6],[[7],[3,'param']],[3,'activityType']],[1,'五进活动']])
Z([[2,'>'],[[6],[[6],[[7],[3,'param']],[3,'nationalMediaUrlList']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'param']],[3,'cityMediaUrlList']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[6],[[7],[3,'param']],[3,'selfMediaUrlList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_4=true;
var x=['./cta/pages/mTActivityDetail/mTActivityDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_4_1()
var hMB=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'bindcustomBackAction',1,'isBackBtnAction',2,'navTitle',3,'navTitleColor',4,'showNavi',5],[],e,s,gg)
_(r,hMB)
var oNB=_n('view')
_rz(z,oNB,'class',7,e,s,gg)
var aRB=_v()
_(oNB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_v()
_(oVB,oXB)
if(_oz(z,10,bUB,eTB,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
return oVB
}
aRB.wxXCkey=2
_2z(z,8,tSB,e,s,gg,aRB,'item','index','index')
var cOB=_v()
_(oNB,cOB)
if(_oz(z,11,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,12,e,s,gg)){oPB.wxVkey=1
}
var lQB=_v()
_(oNB,lQB)
if(_oz(z,13,e,s,gg)){lQB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
lQB.wxXCkey=1
_(r,oNB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/mTActivityDetail/mTActivityDetail.wxml'] = [$gwx8_XC_4, './cta/pages/mTActivityDetail/mTActivityDetail.wxml'];else __wxAppCode__['cta/pages/mTActivityDetail/mTActivityDetail.wxml'] = $gwx8_XC_4( './cta/pages/mTActivityDetail/mTActivityDetail.wxml' );
	;__wxRoute = "cta/pages/mTActivityDetail/mTActivityDetail";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/mTActivityDetail/mTActivityDetail.js";define("cta/pages/mTActivityDetail/mTActivityDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),i=require("../../../utils/util");Page({data:{param:""},gotoUrl:function(t){console.log("=======iiiiii");var a=t.currentTarget.dataset.url,o=this.data.param.activityTitle;i.gotoLink(a,"WEB",o,"")},showImg:function(t){var i=t.currentTarget.dataset.index,a=[];this.data.param.photos.forEach((function(t){a.push(t.photoUrl)})),wx.previewImage({current:a[i],urls:a})},onPageScroll:function(t){t.scrollTop>50?this.setData({isShowNavi:!0}):this.setData({isShowNavi:!1})},getDataAction:function(a){var o=this;i.requestGet(getApp().globalData.url+"tp-base/api/mini-activity-info/detail/"+a,{},(function(i){if(console.log("活动详情---》",i),200==i.data.code){var a=i.data.data;if(a.id){var n=a,e=n.activityDays.split(",");n.activityDayList=e;var r=n.activityType;if("五进活动"==r){var s=n.quinaryActivityType.split(","),l=[];s.forEach((function(t){var i={title:t};l.push(i)})),l.forEach((function(t){"家庭"==t.title?t.count=n.familyCount>0?n.familyCount:"":"学校"==t.title?t.count=n.schoolCount>0?n.schoolCount:"":"乡村"==t.title?t.count=n.villageCount>0?n.villageCount:"":"社区"==t.title?t.count=n.communityCount>0?n.communityCount:"":"幼儿园"==t.title&&(t.count=n.kindergartenCount>0?n.kindergartenCount:"")})),n.activityTypeList=l}else if("创新活动"==r){var c=n.innovateActivityType.split(",");l=[];c.forEach((function(t){var i={title:t};l.push(i)})),n.activityTypeList=l}n.cityMediaUrlList=n.cityMediaUrl?n.cityMediaUrl.split(";"):[],n.nationalMediaUrlList=n.nationalMediaUrl?n.nationalMediaUrl.split(";"):[],n.selfMediaUrlList=n.selfMediaUrl?n.selfMediaUrl.split(";"):[],o.setData({param:n})}else t.showFaileAction("数据异常")}else t.showFaileAction(i.data.msg)}))},customBackAction:function(){"share"==this.data.isFrom?wx.switchTab({url:"/pages/index/index"}):wx.navigateBack()},onLoad:function(t){var i=t.id;this.setData({idStr:i,isFrom:t.isFrom}),this.getDataAction(i)},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{path:"/cta/pages/mTActivityDetail/mTActivityDetail?isFrom=share&id="+this.data.idStr}}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/mTActivityDetail/mTActivityDetail.js'});require("cta/pages/mTActivityDetail/mTActivityDetail.js");$gwx8_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_5 || [];
function gz$gwx8_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_5=true;
var x=['./cta/pages/membership/membership.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/membership/membership.wxml'] = [$gwx8_XC_5, './cta/pages/membership/membership.wxml'];else __wxAppCode__['cta/pages/membership/membership.wxml'] = $gwx8_XC_5( './cta/pages/membership/membership.wxml' );
	;__wxRoute = "cta/pages/membership/membership";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/membership/membership.js";define("cta/pages/membership/membership.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),n=require("../../../utils/util");Page({data:{name:"",memberNo:""},bindViewTap:function(e){},bindViewTapbasic:function(e){wx.navigateTo({url:"./memberinfo/memberinfo?currentStep=1&partnerId=CPT"})},bindViewTapRoles:function(e){wx.navigateTo({url:"./memberinfo/memberinfo?currentStep=2&partnerId=CPT"})},onShareTap:function(e){},onLoad:function(o){var r=this;n.requestGet(e.globalData.url+"tp-base/api/member/getProfile",{partnerId:"CPT"},(function(e){null==e.data.memberProfilePartner&&wx.showModal({content:"您还未注册会员，是否跳转到注册页面？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(e){e.confirm&&wx.navigateTo({url:"../agreement/agreement?partnerId=CPT&type=register"})}});var n=e.data.memberProfilePartner,o=e.data.memberBaseInfo,t="选手";"Y"===n.roleCoach&&(t+="、教练"),"Y"===n.roleUmpire&&(t+="、裁判"),r.setData({memberNo:o.memberNo,roles:t,name:o.name})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/membership/membership.js'});require("cta/pages/membership/membership.js");$gwx8_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_6 || [];
function gz$gwx8_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]])
Z([3,'listIndex'])
Z([3,'listItem'])
Z([[7],[3,'list']])
Z(z[1])
Z([[6],[[7],[3,'listItem']],[3,'equipList']])
Z([3,'index'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'currentPrice']],[[6],[[7],[3,'item']],[3,'originPrice']]])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_6=true;
var x=['./cta/pages/miniEquip/miniEquip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_6_1()
var h1B=_v()
_(r,h1B)
if(_oz(z,0,e,s,gg)){h1B.wxVkey=1
}
var c3B=_v()
_(r,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
if(_oz(z,7,oBC,xAC,gg)){hEC.wxVkey=1
}
hEC.wxXCkey=1
return fCC
}
b9B.wxXCkey=2
_2z(z,5,o0B,a6B,l5B,gg,b9B,'item','index','index')
return t7B
}
c3B.wxXCkey=2
_2z(z,3,o4B,e,s,gg,c3B,'listItem','listIndex','listIndex')
var o2B=_v()
_(r,o2B)
if(_oz(z,8,e,s,gg)){o2B.wxVkey=1
}
h1B.wxXCkey=1
o2B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniEquip/miniEquip.wxml'] = [$gwx8_XC_6, './cta/pages/miniEquip/miniEquip.wxml'];else __wxAppCode__['cta/pages/miniEquip/miniEquip.wxml'] = $gwx8_XC_6( './cta/pages/miniEquip/miniEquip.wxml' );
	;__wxRoute = "cta/pages/miniEquip/miniEquip";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniEquip/miniEquip.js";define("cta/pages/miniEquip/miniEquip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),n=getApp();Page({data:{swiperCurrent:0,bannerList:[],list:[]},gotoLink:function(t){var n=t.currentTarget.dataset.url,e=t.currentTarget.dataset.id,i=t.currentTarget.dataset.path;a.gotoLink(n,"WXAPP",i,e)},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})},getBanner:function(){var t=this;a.requestGet(n.globalData.url+"tp-base/api/banner/tourBanner",{tournamentId:"MINI_EQUIPMENT"},(function(a){console.log("MINI_EQUIPMENT---getBanner--\x3e",a.data),200==a.data.code&&t.setData({bannerList:a.data.data})}))},getDataList:function(){var e=this;a.requestGet(n.globalData.url+"tp-base/api/equip-info/list",{},(function(a){console.log("当前获取商品的数据==》",a),200==a.data.code?e.setData({list:a.data.data}):t.showFaileAction(a.data.msg)}))},onLoad:function(t){this.getBanner(),this.getDataList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniEquip/miniEquip.js'});require("cta/pages/miniEquip/miniEquip.js");$gwx8_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_7 || [];
function gz$gwx8_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'infoBg'])
Z([[2,'=='],[[7],[3,'currentCategory']],[1,3]])
Z([3,'filterBg'])
Z([[2,'=='],[[7],[3,'currentCategory']],[1,1]])
Z([[2,'=='],[[7],[3,'currentCategory']],[1,2]])
Z([3,'changeArea'])
Z([3,'city'])
Z([3,'region'])
Z(z[3])
Z(z[4])
Z(z[1])
Z([[2,'&&'],[[2,'=='],[[7],[3,'currentCategory']],[1,2]],[[7],[3,'organizationName']]])
Z([3,'match-content common-match'])
Z([[2,'||'],[[2,'=='],[[7],[3,'currentCategory']],[1,1]],[[2,'=='],[[7],[3,'currentCategory']],[1,3]]])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'showRace'])
Z([3,'match-list-top'])
Z([[6],[[7],[3,'item']],[3,'bannerUrl']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'favoritescount']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([3,'isShowMore'])
Z(z[4])
Z([[2,'=='],[[6],[[7],[3,'activityList']],[3,'length']],[1,0]])
Z([[7],[3,'activityList']])
Z(z[16])
Z([3,'naviToActivityAction'])
Z(z[18])
Z(z[22])
Z(z[20])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_7=true;
var x=['./cta/pages/miniTennis/miniTennis.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_7_1()
var cGC=_n('view')
_rz(z,cGC,'class',0,e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,1,e,s,gg)){oHC.wxVkey=1
}
var lIC=_n('view')
_rz(z,lIC,'class',2,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,3,e,s,gg)){aJC.wxVkey=1
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,4,e,s,gg)){tKC.wxVkey=1
}
var bMC=_mz(z,'picker',['bindchange',5,'level',1,'mode',2],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,8,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,9,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,10,e,s,gg)){oPC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
oPC.wxXCkey=1
_(lIC,bMC)
var eLC=_v()
_(lIC,eLC)
if(_oz(z,11,e,s,gg)){eLC.wxVkey=1
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
_(cGC,lIC)
var fQC=_n('view')
_rz(z,fQC,'class',12,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,13,e,s,gg)){cRC.wxVkey=1
var oTC=_v()
_(cRC,oTC)
if(_oz(z,14,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(cRC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'view',['bindtap',17,'class',1,'data-bannerUrl',2,'data-fIndex',3,'data-follow',4,'data-id',5],[],aXC,lWC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,23,aXC,lWC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,24,aXC,lWC,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=2
_2z(z,15,oVC,e,s,gg,cUC,'item','index','index')
oTC.wxXCkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,25,e,s,gg)){hSC.wxVkey=1
var o4C=_v()
_(hSC,o4C)
if(_oz(z,26,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(hSC,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_mz(z,'view',['bindtap',29,'class',1,'data-id',2,'data-index',3],[],o8C,h7C,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,33,o8C,h7C,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
_(c9C,lAD)
return c9C
}
f5C.wxXCkey=2
_2z(z,27,c6C,e,s,gg,f5C,'item','index','index')
o4C.wxXCkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
_(cGC,fQC)
oHC.wxXCkey=1
_(r,cGC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniTennis/miniTennis.wxml'] = [$gwx8_XC_7, './cta/pages/miniTennis/miniTennis.wxml'];else __wxAppCode__['cta/pages/miniTennis/miniTennis.wxml'] = $gwx8_XC_7( './cta/pages/miniTennis/miniTennis.wxml' );
	;__wxRoute = "cta/pages/miniTennis/miniTennis";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniTennis/miniTennis.js";define("cta/pages/miniTennis/miniTennis.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),i=getApp();Page({data:{countDataDict:{},swiperCurrent:0,demoBanner:"https://tournament.oss-cn-beijing.aliyuncs.com/vendor/CTA/mini/minilogo.jpg",bannerList:[],current:1,favoritescount:"",hasMoreData:!0,currentCategory:1,searchStr:"",isSelAllCity:!0,areaShow:"选择比赛城市",province:"",city:"",isSelAllCTS:!1,CTSParams:[{title:"CTS250/500",data:"CTS250/500"},{title:"CTS1000",data:"CTS1000"},{title:"CTS2000",data:"4CTS20001"}],isSelAllArea:!1,AreaParams:[{title:"家庭",data:"1"},{title:"幼儿园",data:"2"},{title:"学校",data:"3"},{title:"乡村",data:"4"},{title:"社区",data:"5"}],isSelAllRegion:!1,RegionParams:[{title:"进景区（公园）",data:"1"},{title:"进街区",data:"2"},{title:"进商圈",data:"3"}],CTSParamsStr:"",activeTab:"COMING",matchLoading:!1,list:[],activityList:[],quinaryActivityType:"",innovateActivityType:"",organizationId:"",organizationName:""},checkMyScore:function(){var t=wx.getStorageSync("openId");a.post(i.globalData.url+"ywh-admin/api/playerUser/memberVerifiy",{openId:t,partnerId:"MINI"},(function(t){400!=t.data.code?200==t.data.code&&(t.data.data.partnerId="MINI",console.log(t.data.data),wx.navigateTo({url:"../../../cta/pages/miniTrainingResults/miniTrainingResults",success:function(a){a.eventChannel.emit("acceptDataFromMiniTennis",t.data.data)}})):wx.showModal({title:"提示",content:t.data.msg,showCancel:!1,complete:function(a){a.confirm&&(t.data.msg.startsWith("签到前")||t.data.msg.startsWith("IPIN格式错误")||t.data.msg.startsWith("未维护IPIN信息"))&&wx.navigateTo({url:"/pages/profile/profile"})}})}))},closeOrganization:function(){this.setData({organizationId:"",organizationName:""}),this.getActivityDataList()},registMiniChild:function(){wx.navigateTo({url:"../../pages/miniTennisRegistChild/miniTennisRegistChild"})},equipmentAction:function(){wx.navigateTo({url:"../../pages/miniEquip/miniEquip"})},gotoAssociationNotice:function(){wx.navigateTo({url:"../../pages/associationNotice/associationNotice"})},gotoVolunteersAction:function(){wx.navigateTo({url:"../../pages/tgVolunteers/tgVolunteers"})},gotoUnitsAction:function(){wx.navigateTo({url:"../../pages/tgCooperativeUnits/tgCooperativeUnits"})},cityRankingAction:function(){wx.navigateTo({url:"../../pages/cityRanking/cityRanking"})},honourRankingAction:function(){wx.navigateTo({url:"../../pages/honourRanking/honourRanking"})},gloryRankingAction:function(){wx.navigateTo({url:"../../pages/gloryRank/gloryRank"})},swiperChange:function(t){this.setData({swiperCurrent:t.detail.current})},categoryAction:function(t){var a=t.currentTarget.dataset.index;this.setData({currentCategory:a,current:1,searchStr:"",isSelAllCity:!0,areaShow:1==a?"选择比赛城市":2==a?"选择活动城市":"选择培训城市",province:"",city:""}),1==a?(this.setData({list:[]}),this.getDataList()):2==a?(this.setData({activityList:[]}),this.getActivityDataList()):3==a&&(this.setData({list:[]}),this.getDataList())},zhibo:function(t){this.setData({isBack:!0});var a=t.currentTarget.dataset.tournamentid;wx.navigateTo({url:"/pages/zhibo/zhibo?tournamentId="+a})},signup:function(t){this.setData({isBack:!0});var a=t.currentTarget.dataset.tournamentid;wx.navigateTo({url:"/pages/sign/sign?tournamentId="+a})},searchAction:function(t){this.data.searchStr=t.detail.value,this.data.current=1,1==this.data.currentCategory?(this.data.list=[],this.getDataList()):2==this.data.currentCategory?(this.data.activityList=[],this.getActivityDataList()):3==this.data.currentCategory&&(this.data.list=[],this.getDataList())},allCityBtnAction:function(){this.setData({isSelAllCity:!0,areaShow:1==this.data.currentCategory?"选择比赛城市":"选择活动城市",province:"",city:"",current:1}),1==this.data.currentCategory?(this.data.list=[],this.getDataList()):2==this.data.currentCategory?(this.data.activityList=[],this.getActivityDataList()):3==this.data.currentCategory&&(this.data.list=[],this.getDataList())},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,i=a[0],e="";a.length>=2&&(e=a[1]),this.setData({areaShow:i+e,province:i.substring(0,2),city:e.replace("市",""),isSelAllCity:!1,current:1}),1==this.data.currentCategory?(this.data.list=[],this.getDataList()):2==this.data.currentCategory?(this.data.activityList=[],this.getActivityDataList()):3==this.data.currentCategory&&(this.data.list=[],this.getDataList())},selAllCTSAction:function(){this.data.CTSParams.forEach((function(t){t.sel=!1}));this.setData({isSelAllCTS:!this.data.isSelAllCTS,CTSParams:this.data.CTSParams,CTSParamsStr:"",current:1,list:[]}),this.getDataList()},selCTSAction:function(t){var a=t.currentTarget.dataset.index;console.log(a),this.data.CTSParams[a].sel=!this.data.CTSParams[a].sel;this.setData({isSelAllCTS:!1,CTSParams:this.data.CTSParams,current:1,list:[]});var i=[];this.data.CTSParams.forEach((function(t){t.sel&&i.push(t.data)})),i.length>0&&i.length<=3?this.data.CTSParamsStr=i.join(","):this.data.CTSParamsStr="",this.getDataList()},selAllAreaAction:function(){this.data.AreaParams.forEach((function(t){t.sel=!1}));this.setData({isSelAllArea:!this.data.isSelAllArea,AreaParams:this.data.AreaParams,current:1,quinaryActivityType:""}),this.getActivityDataList()},selAreaAction:function(t){var a=t.currentTarget.dataset.index;console.log(a),this.data.AreaParams[a].sel=!this.data.AreaParams[a].sel;this.setData({isSelAllArea:!1,AreaParams:this.data.AreaParams,current:1});var i=[];this.data.AreaParams.forEach((function(t){t.sel&&i.push(t.title)})),i.length>0&&i.length<=5?this.data.quinaryActivityType=i.join(","):this.data.quinaryActivityType="",this.getActivityDataList()},selAllRegionAction:function(){this.data.RegionParams.forEach((function(t){t.sel=!1}));this.setData({isSelAllRegion:!this.data.isSelAllRegion,RegionParams:this.data.RegionParams,current:1,innovateActivityType:""}),this.getActivityDataList()},selRegionAction:function(t){var a=t.currentTarget.dataset.index;console.log(a),this.data.RegionParams[a].sel=!this.data.RegionParams[a].sel;this.setData({isSelAllRegion:!1,RegionParams:this.data.RegionParams,current:1});var i=[];this.data.RegionParams.forEach((function(t){t.sel&&i.push(t.title)})),i.length>0&&i.length<=3?this.data.innovateActivityType=i.join(","):this.data.innovateActivityType="",this.getActivityDataList()},tap:function(t){var e=t.currentTarget.dataset.favoritescount,n=t.currentTarget.dataset.findex,s=t.currentTarget.dataset.id,o=this.data.favoritescount;0===e?(o[n]=1,this.setData({favoritescount:o}),a.post(i.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:"Y",openId:i.globalData.openId,tournamentId:s},(function(t){console.log("guanzhu---\x3e",t)}))):(o[n]=0,this.setData({favoritescount:o}),a.post(i.globalData.url+"xqwl-competition/api/tournamentInfo/addTheAttention",{followFlag:"N",openId:i.globalData.openId,tournamentId:s},(function(t){console.log("quguan---\x3e",t)})))},onPageScroll:function(t){t.scrollTop>100?this.setData({floorstatus:!0}):this.setData({floorstatus:!1})},goTop:function(t){wx.pageScrollTo?wx.pageScrollTo({scrollTop:0}):wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"})},getBanner:function(){var e=this;a.requestGet(i.globalData.url+"tp-base/api/banner/tourBanner",{tournamentId:"MINI"},(function(a){console.log("westson---getBanner--\x3e",a.data),200==a.data.code?e.setData({bannerList:a.data.data}):t.showFaileAction("请求失败，请稍后再试")}))},getCountAction:function(){var e=this;a.requestGet(i.globalData.url+"tp-base/api/tournamentInfo/statisticsByMini",{},(function(i){console.log("=====获取统计数据=====>",i),200==i.statusCode&&i.data?(i.data.tourCountFormat=a.getMillion(i.data.tourCount),i.data.playerCountFormat=a.getMillion(i.data.playerCount),i.data.unitCountFormat=a.getMillion(i.data.unitCount>0?i.data.unitCount:0),i.data.volunteerCountFormat=a.getMillion(i.data.volunteerCount>0?i.data.volunteerCount:0),e.setData({countDataDict:i.data})):t.showFaileAction("请求失败")}))},getActivityDataList:function(){var e={province:this.data.province,city:this.data.city,quinaryActivityType:this.data.quinaryActivityType,innovateActivityType:this.data.innovateActivityType,keywords:this.data.searchStr,current:this.data.current,activityType:"五进活动,创新活动"};this.data.organizationId&&(e.organizationId=this.data.organizationId);var n=this;console.log("=参数===>",e),a.requestGet(i.globalData.url+"tp-base/api/mini-activity-info/list",e,(function(i){if(console.log("当前获取的活动数据==》",i),200==i.data.code){var e=i.data.data.records;1==n.data.current&&(n.data.activityList=[]);var s=n.data.activityList.concat(e);s.forEach((function(t){t.visitsFormat=a.getMillion(t.visits)})),n.setData({activityList:s}),i.data.data.current===i.data.data.pages?n.data.hasMoreData=!1:i.data.data.current<i.data.data.pages&&(n.data.hasMoreData=!0)}else t.showFaileAction(i.data.msg)}))},getDataList:function(){var e={openId:i.globalData.openId,province:this.data.province,location:this.data.city,subCategory:this.data.CTSParamsStr,keyword:this.data.searchStr,current:this.data.current,isDev:i.globalData.isDev,type:"MINI",tourType:1==this.data.currentCategory?"MINI":"MINI_TRAIN"},n=this;console.log("=参数===>",e),a.requestGet(i.globalData.url+"tp-base/api/tournamentInfo/getTourListByCtr",e,(function(i){if(console.log("当前获取的数据==》",i),200==i.data.code){var e=i.data.data.records;1==n.data.current&&(n.data.list=[]);var s=n.data.list.concat(e),o=[],r=n.data.activeTab;s.forEach((function(t,i){var e=a.replaceSpecialChar(t.name);t.location=a.replaceSpecialChar(t.location),t.name=e,o[i]="FAVORITES"==r?1:t.favoritesCount,t.playerCountFormat=a.getMillion(t.playerCount),t.viewCountsFormat=a.getMillion(t.viewCounts)})),n.setData({list:s,favoritescount:o}),i.data.data.current===i.data.data.pages?n.data.hasMoreData=!1:i.data.data.current<i.data.data.pages&&(n.data.hasMoreData=!0)}else t.showFaileAction(i.data.msg);n.setData({matchLoading:!1})}))},underDevelopAction:function(){t.showSucAction("功能开发中")},naviToActivityAction:function(t){var a=t.currentTarget.dataset.id,i=t.currentTarget.dataset.index;this.data.activityList[i].visits=this.data.activityList[i].visits+1,this.data.activityList[i].visitsFormat=this.data.activityList[i].visitsFormat+1;var e=this;setTimeout((function(){e.setData({activityList:e.data.activityList})}),2e3),wx.navigateTo({url:"../../pages/mTActivityDetail/mTActivityDetail?id="+a})},showRace:function(t){console.log(t);var a=t.currentTarget.dataset.findex,i="../../../pages/notice/notice?id="+t.currentTarget.dataset.id+"&follow="+a+"&findex="+a;wx.navigateTo({url:i})},showAlertRegistChild:function(){var t=this,e=wx.getStorageSync("openId");a.requestGet(i.globalData.url+"tp-base/api/mini-member-info/myChild/"+e,{},(function(a){console.log("孩子列表=====>",a),200==a.data.code&&(a.data.data&&0!=a.data.data.length||wx.showModal({title:"温馨提示",content:"您当前暂未注册/绑定孩子",confirmText:"注册绑定",cancelText:"关闭",complete:function(a){a.cancel,a.confirm&&t.registMiniChild()}}))}))},onLoad:function(t){this.setData({matchLoading:!0}),this.getCountAction(),this.getBanner(),this.getDataList();var a=this;setTimeout((function(){a.showAlertRegistChild()}),1e3)},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1}),1==this.data.currentCategory?(this.data.list=[],this.getDataList()):2==this.data.currentCategory?(this.data.activityList=[],this.getActivityDataList()):3==this.data.currentCategory&&(this.data.list=[],this.getDataList()),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,1==this.data.currentCategory?this.getDataList():2==this.data.currentCategory?this.getActivityDataList():3==this.data.currentCategory&&this.getDataList())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniTennis/miniTennis.js'});require("cta/pages/miniTennis/miniTennis.js");$gwx8_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_8 || [];
function gz$gwx8_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'childList']])
Z([3,'index'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'updateYear']]],[[2,'!='],[[6],[[7],[3,'item']],[3,'updateYear']],[[7],[3,'currentYear']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_8=true;
var x=['./cta/pages/miniTennisAthList/miniTennisAthList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_8_1()
var eDD=_v()
_(r,eDD)
var bED=function(xGD,oFD,oHD,gg){
var cJD=_v()
_(oHD,cJD)
if(_oz(z,2,xGD,oFD,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
return oHD
}
eDD.wxXCkey=2
_2z(z,0,bED,e,s,gg,eDD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniTennisAthList/miniTennisAthList.wxml'] = [$gwx8_XC_8, './cta/pages/miniTennisAthList/miniTennisAthList.wxml'];else __wxAppCode__['cta/pages/miniTennisAthList/miniTennisAthList.wxml'] = $gwx8_XC_8( './cta/pages/miniTennisAthList/miniTennisAthList.wxml' );
	;__wxRoute = "cta/pages/miniTennisAthList/miniTennisAthList";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniTennisAthList/miniTennisAthList.js";define("cta/pages/miniTennisAthList/miniTennisAthList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),i=require("../../../utils/util"),e=getApp();Page({data:{childList:[]},view:function(t){var i=t.currentTarget.dataset.index,e=this.data.childList[i];wx.navigateTo({url:"../../pages/miniTennisRegistChild/miniTennisRegistChild?from=modify",success:function(t){t.eventChannel.emit("acceptDataFromMiniTennisRegistChild",e)}})},modifyBtnAction:function(t){var i=t.currentTarget.dataset.index,e=this.data.childList[i];wx.navigateTo({url:"../../pages/miniTennisRegistChild/miniTennisRegistChild?from=modify",success:function(t){t.eventChannel.emit("acceptDataFromMiniTennisRegistChild",e)}})},unBindChild:function(t){var i=t.currentTarget.dataset.index,e=this.data.childList[i],n=e.id,a="是否确认删除运动员"+e.name,o=this;wx.showModal({title:a,content:"",cancelText:"再想想",confirmText:"删除",confirmColor:"#f00606",complete:function(t){t.cancel,t.confirm&&o.delChild(n,i)}})},delChild:function(n,a){var o=wx.getStorageSync("openId"),s=this;i.post(e.globalData.url+"tp-base/api/mini-member-info/delChild/"+o+"/"+n,{},(function(i){console.log("删除孩子=====>",i),200==i.data.code?(t.showSucAction("删除成功"),s.data.childList.splice(a,1),s.setData({childList:s.data.childList})):t.showFaileAction(i.data.msg)}))},getChildList:function(){var n=wx.getStorageSync("openId"),a=this;i.requestGet(e.globalData.url+"tp-base/api/mini-member-info/myChild/"+n,{},(function(i){if(console.log("孩子列表=====>",i),200==i.data.code){var e=i.data.data?i.data.data:[];e.length>0&&(e.forEach((function(t){t.updateYear=t.lastUpdateCityTime?t.lastUpdateCityTime.substring(0,4):""})),a.setData({childList:e}))}else t.showFaileAction(i.data.msg)}))},onLoad:function(t){var i=(new Date).getFullYear();this.setData({currentYear:i}),this.getChildList()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniTennisAthList/miniTennisAthList.js'});require("cta/pages/miniTennisAthList/miniTennisAthList.js");$gwx8_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_9 || [];
function gz$gwx8_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'modifyPage']]],[[7],[3,'isRegist']]])
Z(z[0])
Z([[7],[3,'isRegist']])
Z([[2,'&&'],[[7],[3,'isRegist']],[[2,'!='],[[7],[3,'from']],[1,'CPC']]])
Z(z[2])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'modifyPage']]],[[2,'||'],[[2,'||'],[[7],[3,'isRegist']],[[7],[3,'isBind']]],[[7],[3,'isReadyBind']]]],[[2,'!='],[[7],[3,'from']],[1,'CPC']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'modifyPage']]],[[2,'||'],[[7],[3,'isBind']],[[7],[3,'isRegist']]]])
Z([[7],[3,'modifyPage']])
Z([[7],[3,'isReadyBind']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'modifyPage']]],[[2,'!='],[[7],[3,'from']],[1,'CPC']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_9=true;
var x=['./cta/pages/miniTennisRegistChild/miniTennisRegistChild.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_9_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
}
var cMD=_v()
_(r,cMD)
if(_oz(z,1,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(r,oND)
if(_oz(z,2,e,s,gg)){oND.wxVkey=1
}
var lOD=_v()
_(r,lOD)
if(_oz(z,3,e,s,gg)){lOD.wxVkey=1
}
var aPD=_v()
_(r,aPD)
if(_oz(z,4,e,s,gg)){aPD.wxVkey=1
}
var tQD=_v()
_(r,tQD)
if(_oz(z,5,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(r,eRD)
if(_oz(z,6,e,s,gg)){eRD.wxVkey=1
}
var bSD=_v()
_(r,bSD)
if(_oz(z,7,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(r,oTD)
if(_oz(z,8,e,s,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(r,xUD)
if(_oz(z,9,e,s,gg)){xUD.wxVkey=1
}
oLD.wxXCkey=1
cMD.wxXCkey=1
oND.wxXCkey=1
lOD.wxXCkey=1
aPD.wxXCkey=1
tQD.wxXCkey=1
eRD.wxXCkey=1
bSD.wxXCkey=1
oTD.wxXCkey=1
xUD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniTennisRegistChild/miniTennisRegistChild.wxml'] = [$gwx8_XC_9, './cta/pages/miniTennisRegistChild/miniTennisRegistChild.wxml'];else __wxAppCode__['cta/pages/miniTennisRegistChild/miniTennisRegistChild.wxml'] = $gwx8_XC_9( './cta/pages/miniTennisRegistChild/miniTennisRegistChild.wxml' );
	;__wxRoute = "cta/pages/miniTennisRegistChild/miniTennisRegistChild";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniTennisRegistChild/miniTennisRegistChild.js";define("cta/pages/miniTennisRegistChild/miniTennisRegistChild.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),i=require("../../../utils/util");Page({data:{isRegist:!1,isBind:!1,isReadyBind:!1,name:"",idNumber:"",birthday:"",sex:"",sexList:["男","女"],province:"",city:"",unit:"",school:"",relationType:"",relationTypeList:["父亲","母亲","爷爷","奶奶","姥爷","姥姥","教练","其他"]},modifyBtnAction:function(){var a={wxOpenid:wx.getStorageSync("openId"),idNumber:this.data.idNumber};a.id=this.data.miniMemberNumber,a.provinceTitle=this.data.province,a.cityTitle=this.data.city,a.userCompany=this.data.unit,a.userSchool=this.data.school,console.log("打印一下补充更改信息参数---》",a);i.post(getApp().globalData.url+"tp-base/api/mini-member-info/edit",a,(function(i){if(console.log("=====>",i),200==i.data.code){t.showSucAction("保存成功");var a=getCurrentPages();a[a.length-2].getChildList(),setTimeout((function(){wx.navigateBack()}),1e3)}else t.showFaileAction(i.data.msg)}))},goList:function(){wx.navigateTo({url:"../../pages/miniTennisAthList/miniTennisAthList"})},relationTypeSel:function(t){var i=this.data.relationTypeList[parseInt(t.detail.value)];this.setData({relationType:i})},changeArea:function(t){console.log(t.detail.value);var i=t.detail.value,a=i[0],e="";i.length>=2&&(e=i[1]),this.setData({province:a,city:e})},selDate:function(t){var i=t.detail.value;this.setData({birthday:i})},sexTypeSel:function(t){var i=this.data.sexList[parseInt(t.detail.value)];this.setData({sex:i})},endInputAction:function(t){this.data.name&&this.data.idNumber&&this.requestService(1)},myInputAction:function(t){var i=t.currentTarget.dataset.type,a=t.detail.value;"name"==i?this.data.name=a:"idNumber"==i?this.data.idNumber=a:"school"==i?this.data.school=a:"unit"==i&&(this.data.unit=a)},pushBtnAction:function(){this.data.name?this.data.idNumber?this.data.sex||!this.data.isRegist?this.data.birthday||!this.data.isRegist?this.data.province||!this.data.isRegist?this.data.school||!this.data.isRegist||"CPC"==this.data.from?this.data.unit||!this.data.isRegist||"CPC"==this.data.from?this.data.relationType||"CPC"==this.data.from?this.data.isBind?this.requestService(3):this.requestService(2):t.showFaileAction("请选择与注册人的关系"):t.showFaileAction("请输入所在培训机构"):t.showFaileAction("请输入所属学校"):t.showFaileAction("请选择省市"):t.showFaileAction("请选择出生日期"):t.showFaileAction("请选择性别"):t.showFaileAction("请输入证件号"):t.showFaileAction("请输入实名")},requestService:function(a){1==a&&this.setData({isBind:!1,isReadyBind:!1,isRegist:!1});var e=wx.getStorageSync("openId"),s=wx.getStorageSync("profile").nickName;if("CPC"!=this.data.from){o={action:a,wxOpenid:e,name:this.data.name,idNumber:this.data.idNumber};2==a?(o.birthday=this.data.birthday,o.sex=this.data.sex,o.relationType=this.data.relationType,o.provinceTitle=this.data.province,o.cityTitle=this.data.city,o.userCompany=this.data.unit,o.userSchool=this.data.school):3==a&&(o.relationType=this.data.relationType),console.log("打印一下参数---》",o);var n=this;i.post(getApp().globalData.url+"tp-base/api/mini-member-info/relation",o,(function(i){if(console.log("=====>",i),200==i.data.code)if(1==a)if(i.data.data&&i.data.data.id){var e=i.data.data;2==e.action?n.setData({isBind:!0}):n.setData({isReadyBind:!0}),n.setData({name:e.name,idNumber:e.idNumber,relationType:e.relationType})}else n.setData({isRegist:!0});else 2==a?(t.showSucAction("注册成功"),setTimeout((function(){wx.navigateBack()}),500)):3==a&&(t.showSucAction("绑定成功"),setTimeout((function(){wx.navigateBack()}),500));else t.showFaileAction(i.data.msg)}))}else{var o;(o={action:2,openId:e,parentName:s,name:this.data.name,idNumber:this.data.idNumber}).birthday=this.data.birthday,o.sex="男"==this.data.sex?1:2,o.province=this.data.province,o.city=this.data.city,o.userCompany=this.data.unit,o.school=this.data.school,o.relationType=this.data.relationType,console.log("打印一下参数---》",o);i.post(getApp().globalData.url+"ywh-admin/api/cpcuser/relation",o,(function(i){console.log("=====>",i),200==i.data.code?(t.showSucAction("注册成功"),setTimeout((function(){wx.navigateBack()}),500)):t.showFaileAction(i.data.msg)}))}},onLoad:function(t){var i=t.from,a=t.partnerId;if("MINICOACH"==a&&wx.setNavigationBarTitle({title:"小网球教练员注册"}),this.setData({partnerId:a}),console.log("=====>>",i),"modify"==i){this.setData({modifyPage:!0,isRegist:!0}),wx.setNavigationBarTitle({title:"补充更改信息"});var e=this.getOpenerEventChannel(),s=this;e.on("acceptDataFromMiniTennisRegistChild",(function(t){console.log("===>>",t),s.setData({name:t.name,idNumber:t.idNumber,province:t.province,city:t.city,unit:t.unit,school:t.school,miniMemberNumber:t.miniMemberNumber})}))}else if("CPC"==i){this.setData({isRegist:!0}),wx.setNavigationBarTitle({title:"注册运动员"});var n=t.name,o=t.idcard,r=this.getBirthDateAndGender(o);this.setData({from:i,name:n,idNumber:o,birthday:r?r.birthDate:"",sex:r.gender})}},getBirthDateAndGender:function(t){var i="",a="";if(18===t.length)i=t.substr(6,8),a=parseInt(t.substr(16,1));else{if(15!==t.length)return"";i="19"+t.substr(6,6),a=parseInt(t.substr(14,1))}var e=i.substr(0,4),s=i.substr(4,2),n=i.substr(6,2);return{birthDate:"".concat(e,"-").concat(s,"-").concat(n),gender:a%2==1?"男":"女"}},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniTennisRegistChild/miniTennisRegistChild.js'});require("cta/pages/miniTennisRegistChild/miniTennisRegistChild.js");$gwx8_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_10 || [];
function gz$gwx8_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'content'])
Z([3,'width:80%;'])
Z([[7],[3,'trainingCourseTo']])
Z([[2,'!='],[[7],[3,'partnerId']],[1,'CTAP']])
Z(z[4])
Z(z[4])
Z(z[4])
Z(z[4])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z([[2,'&&'],[[2,'!='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'totalResult']],[1,'未过']]])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_10=true;
var x=['./cta/pages/miniTrainingResults/miniTrainingResults.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var fWD=_n('view')
_rz(z,fWD,'class',0,e,s,gg)
var oZD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c1D=_v()
_(oZD,c1D)
if(_oz(z,3,e,s,gg)){c1D.wxVkey=1
}
var o2D=_v()
_(oZD,o2D)
if(_oz(z,4,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(oZD,l3D)
if(_oz(z,5,e,s,gg)){l3D.wxVkey=1
}
var a4D=_v()
_(oZD,a4D)
if(_oz(z,6,e,s,gg)){a4D.wxVkey=1
}
var t5D=_v()
_(oZD,t5D)
if(_oz(z,7,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(oZD,e6D)
if(_oz(z,8,e,s,gg)){e6D.wxVkey=1
}
var b7D=_v()
_(oZD,b7D)
if(_oz(z,9,e,s,gg)){b7D.wxVkey=1
}
var o8D=_v()
_(oZD,o8D)
if(_oz(z,10,e,s,gg)){o8D.wxVkey=1
}
var x9D=_v()
_(oZD,x9D)
if(_oz(z,11,e,s,gg)){x9D.wxVkey=1
}
var o0D=_v()
_(oZD,o0D)
if(_oz(z,12,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(oZD,fAE)
if(_oz(z,13,e,s,gg)){fAE.wxVkey=1
}
c1D.wxXCkey=1
o2D.wxXCkey=1
l3D.wxXCkey=1
a4D.wxXCkey=1
t5D.wxXCkey=1
e6D.wxXCkey=1
b7D.wxXCkey=1
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
fAE.wxXCkey=1
_(fWD,oZD)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,14,e,s,gg)){cXD.wxVkey=1
}
var hYD=_v()
_(fWD,hYD)
if(_oz(z,15,e,s,gg)){hYD.wxVkey=1
}
cXD.wxXCkey=1
hYD.wxXCkey=1
_(r,fWD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/miniTrainingResults/miniTrainingResults.wxml'] = [$gwx8_XC_10, './cta/pages/miniTrainingResults/miniTrainingResults.wxml'];else __wxAppCode__['cta/pages/miniTrainingResults/miniTrainingResults.wxml'] = $gwx8_XC_10( './cta/pages/miniTrainingResults/miniTrainingResults.wxml' );
	;__wxRoute = "cta/pages/miniTrainingResults/miniTrainingResults";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/miniTrainingResults/miniTrainingResults.js";define("cta/pages/miniTrainingResults/miniTrainingResults.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{totalResult:"",tennisLevel:"",trainingCourseTo:"",certificateNumber:"",city:"",practicalUpper6:"",trainingCourseFrom:"",name:"",idNumber:"",practicalUnder6:"",scoreWritten:"",attendance:"",techResult:"",teachResult:"",theoryResult:"",refund:"",absent:"",partnerId:""},onLoad:function(e){var t=this;this.getOpenerEventChannel().on("acceptDataFromMiniTennis",(function(e){console.log(e),t.setData({totalResult:e.totalResult,tennisLevel:e.tennisLevel,trainingCourseTo:e.trainingCourseTo,certificateNumber:e.certificateNumber,city:e.city,practicalUpper6:e.practicalUpper6,trainingCourseFrom:e.trainingCourseFrom,name:e.name,idNumber:e.idNumber,practicalUnder6:e.practicalUnder6,scoreWritten:e.scoreWritten,attendance:e.attendance,techResult:e.techResult,teachResult:e.teachResult,theoryResult:e.theoryResult,refund:e.refund,absent:e.absent,partnerId:e.partnerId})}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/miniTrainingResults/miniTrainingResults.js'});require("cta/pages/miniTrainingResults/miniTrainingResults.js");$gwx8_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_11 || [];
function gz$gwx8_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box'])
Z([[2,'!='],[[7],[3,'readonly']],[1,'Y']])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_11=true;
var x=['./cta/pages/organizer/organizer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_11_1()
var hCE=_n('view')
var cEE=_n('view')
_rz(z,cEE,'class',0,e,s,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,1,e,s,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,2,e,s,gg)){lGE.wxVkey=1
}
oFE.wxXCkey=1
lGE.wxXCkey=1
_(hCE,cEE)
var oDE=_v()
_(hCE,oDE)
if(_oz(z,3,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/organizer/organizer.wxml'] = [$gwx8_XC_11, './cta/pages/organizer/organizer.wxml'];else __wxAppCode__['cta/pages/organizer/organizer.wxml'] = $gwx8_XC_11( './cta/pages/organizer/organizer.wxml' );
	;__wxRoute = "cta/pages/organizer/organizer";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/organizer/organizer.js";define("cta/pages/organizer/organizer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=(require("../../../utils/util3"),require("../../../utils/util")),e=function(a,t){return!!a||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{id:null,orgName:"",readonly:"N",name:"",province:null,provinceCode:null,city:null,cityCode:null,funding:null,record:null,team:null,facility:null,scale:null,wxOpenid:null,region:["省"," 市"," 区"],indexIdType:0,phone:"",memberInfo:{}},getOrg:function(){var e=this;t.requestGet(a.globalData.url+"tp-base/api/organizerinfo/checkdetail",{wxOpenid:wx.getStorageSync("openId"),partnerId:e.data.partnerId},(function(a){console.info(a),200==a.data.code&&e.setData({orgName:a.data.data.orgName,name:a.data.data.name,id:a.data.data.id,province:a.data.data.province,city:a.data.data.city,funding:a.data.data.funding,record:a.data.data.record,team:a.data.data.team,facility:a.data.data.facility,scale:a.data.data.scale,courtCount:a.data.data.courtCount,phone:a.data.data.phone,region:[a.data.data.province,a.data.data.city]})}))},onLoad:function(a){var t=a.partnerId,e=a.readonly?a.readonly:"N";this.setData({readonly:e,partnerId:t}),this.getOrg()},inputValue:function(a){"orgName"==a.target.id?this.setData({orgName:a.detail.value}):"name"==a.target.id?this.setData({name:a.detail.value}):"phone"==a.target.id?this.setData({phone:a.detail.value}):"funding"==a.target.id?this.setData({funding:a.detail.value}):"record"==a.target.id?this.setData({record:a.detail.value}):"team"==a.target.id?this.setData({team:a.detail.value}):"facility"==a.target.id?this.setData({facility:a.detail.value}):"scale"==a.target.id?this.setData({scale:a.detail.value}):"courtCount"==a.target.id&&this.setData({courtCount:a.detail.value})},bindRegionChange:function(a){this.setData({region:a.detail.value,province:a.detail.value[0],city:a.detail.value[1]})},getPhoneNumber:function(e){var n=this,o=wx.getSystemInfoSync().SDKVersion;t.compareVersion(o,"2.19.2")>=0?t.requestGet(a.globalData.url+"tp-base/api/getPhoneNumber",{code:e.detail.code},(function(a){console.log(a);var t=a.data.phone_info;t&&t.phoneNumber&&n.setData({phone:t.phoneNumber})})):(wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),console.log(e.detail.code))},submit:function(){if(e(this.data.orgName,"请填写单位名称")&&e(this.data.name,"请填写姓名")&&e(this.data.phone,"请填写手机号")){if(!/^1[3456789]\d{9}$/.test(this.data.phone))return wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1;if((null!=this.data.province&&null!=this.data.city||e(null,"请选择常住地"))&&e(this.data.funding,"请填写资金状况")&&e(this.data.record,"请填写往年情况")&&e(this.data.team,"请填写办赛团队情况")&&e(this.data.facility,"请填基础设施情况")&&e(this.data.scale,"请填预计参赛情况")){var n=wx.getStorageSync("openId");wx.getStorageSync("unionid");this.setData({wxOpenid:n}),console.info(this.data),null==this.data.id?t.post(a.globalData.url+"tp-base/api/organizerinfo/submit",this.data,(function(a){console.log(a.data.code),200==a.data.code?wx.showModal({content:"保存成功",showCancel:!1,complete:function(a){wx.navigateBack()}}):wx.showModal({content:a.data.msg,showCancel:!1,success:function(a){}})}),(function(a){console.error("加载失败"+a.errMsg)}),"正在加载...",!1):t.post(a.globalData.url+"tp-base/api/organizerinfo/update",this.data,(function(a){console.log(a),200==a.data.code?wx.showModal({content:"保存成功！",showCancel:!1,complete:function(a){wx.navigateBack()}}):wx.showModal({content:a.data.msg,showCancel:!1,success:function(a){}})}),(function(a){console.error("加载失败"+a.errMsg)}),"正在加载...",!1)}}},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/organizer/organizer.js'});require("cta/pages/organizer/organizer.js");$gwx8_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_12 || [];
function gz$gwx8_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/image/fdImg/img_left_b.png'])
Z([3,'#fff'])
Z([3,'城市之星排行榜'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#2E4B01']])
Z([[7],[3,'isShowNavi']])
Z([3,'rankingContainer'])
Z([[2,'!='],[[7],[3,'dataType']],[1,3]])
Z(z[6])
Z([[7],[3,'rankingList']])
Z([3,'index'])
Z([[2,'<='],[[6],[[7],[3,'item']],[3,'ranking']],[1,3]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'rankingList']],[3,'length']],[1,0]],[[2,'!='],[[7],[3,'dataType']],[1,3]]])
Z([[2,'=='],[[7],[3,'dataType']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_12=true;
var x=['./cta/pages/cityRanking/cityRanking.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_12_1()
var tIE=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,tIE)
var eJE=_n('view')
_rz(z,eJE,'class',5,e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,6,e,s,gg)){bKE.wxVkey=1
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,7,e,s,gg)){oLE.wxVkey=1
}
var fOE=_v()
_(eJE,fOE)
var cPE=function(oRE,hQE,cSE,gg){
var lUE=_v()
_(cSE,lUE)
if(_oz(z,10,oRE,hQE,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
return cSE
}
fOE.wxXCkey=2
_2z(z,8,cPE,e,s,gg,fOE,'item','index','index')
var xME=_v()
_(eJE,xME)
if(_oz(z,11,e,s,gg)){xME.wxVkey=1
}
var oNE=_v()
_(eJE,oNE)
if(_oz(z,12,e,s,gg)){oNE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
xME.wxXCkey=1
oNE.wxXCkey=1
_(r,eJE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/cityRanking/cityRanking.wxml'] = [$gwx8_XC_12, './cta/pages/cityRanking/cityRanking.wxml'];else __wxAppCode__['cta/pages/cityRanking/cityRanking.wxml'] = $gwx8_XC_12( './cta/pages/cityRanking/cityRanking.wxml' );
	;__wxRoute = "cta/pages/cityRanking/cityRanking";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/cityRanking/cityRanking.js";define("cta/pages/cityRanking/cityRanking.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),i=getApp();Page({data:{childList:[],dataType:"",currentChild:"",currentRank:"",areaShow:"",province:"",city:"",tagList:[{title:"U10标球组"},{title:"U10绿球组"},{title:"U10橙球组"},{title:"U8红球组"},{title:"U12男子组"},{title:"U12女子组"}],currentTag:"U10标球组",searchStr:"",current:1,hasMoreData:!0,rankingList:[],cityList:[]},selDataForCity:function(t){var a=t.currentTarget.dataset.index;console.log("this.data.cityList=",this.data.cityList);var i=this.data.cityList[a];console.log("dict=",i);var e=i.city,n=i.province,r=this.dealProvinceAndCity(n,e);this.setData({areaShow:r.province+r.city,province:r.province,city:r.city,current:1}),this.getDataList(!0),this.getCurrentRank()},getCurrentRank:function(){this.data.currentRank="";var e=this.data.currentTag.substring(0,3),n=this.data.currentTag.substring(3),r=this.data.currentChild.idNumber,s=this.data.province?this.data.province:this.data.city,c=this.data.city;if(c){var o=i.globalData.url+"tp-base/api/mini-city-ranking/myRanking/"+r+"/"+s+"/"+c+"/"+e+"/"+n,d=this;a.requestGet(o,{},(function(a){200==a.data.code?a.data.data&&d.setData({currentRank:a.data.data}):t.showFaileAction(a.data.msg)}))}},selChildAction:function(t){var a=t.currentTarget.dataset.index;this.data.childList.forEach((function(t,i){t.isSel=a==i}));this.setData({childList:this.data.childList,currentChild:this.data.childList[a]}),this.getCurrentRank()},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,i=a[0],e="";a.length>=2&&(e=a[1]);var n=this.dealProvinceAndCity(i,e);this.setData({areaShow:n.province+n.city,province:n.province,city:n.city,current:1}),this.getDataList(!0),this.getCurrentRank()},dealProvinceAndCity:function(t,a){var i={province:t,city:a};return t.includes("省")?t.includes("黑龙江")?i.province=t.substring(0,3):i.province=t.substring(0,2):t.includes("北京")||t.includes("上海")||t.includes("天津")||t.includes("重庆")||t.includes("市")||t.includes("香港")||t.includes("澳门")?i.province="":t.includes("内蒙古")?i.province=t.substring(0,3):(t.includes("广西")||t.includes("西藏")||t.includes("宁夏")||t.includes("新疆"))&&(i.province=t.substring(0,2)),a.includes("市")&&(i.city=a.replace("市","")),i},searchAction:function(t){this.data.searchStr=t.detail.value,this.data.current=1,this.getDataList()},selTagAction:function(t){var a=t.currentTarget.dataset.index;if(this.data.tagList[a].title!=this.data.currentTag){var i="";this.data.tagList.forEach((function(t,e){t.isSel=!1,a==e&&(t.isSel=!0,i=t.title)})),this.data.currentTag=i;this.setData({tagList:this.data.tagList,currentTag:this.data.currentTag,current:1}),this.getCurrentRank(),this.getDataList()}},onPageScroll:function(t){t.scrollTop>50?this.setData({isShowNavi:!0}):this.setData({isShowNavi:!1})},getChildRank:function(){var e=wx.getStorageSync("openId"),n=this;a.requestGet(i.globalData.url+"tp-base/api/mini-member-info/myChild/"+e,{},(function(a){if(console.log("孩子列表=====>",a),200==a.data.code){var i=a.data.data?a.data.data:[];i.length>0&&(i.forEach((function(t,a){t.isSel=0==a})),n.setData({childList:i,currentChild:i[0]}),n.getCurrentRank())}else t.showFaileAction(a.data.msg)}))},getDataList:function(e){var n="",r="";"U8红球组"===this.data.currentTag?(n="U8",r="红球组"):(n=this.data.currentTag.substring(0,3),r=this.data.currentTag.substring(3));var s={rankProvince:this.data.province,rankCity:this.data.city,keywords:this.data.searchStr,current:this.data.current,itemType:n,itemGroup:r,bigItem:!0},c=this;console.log("=参数===>",s),a.requestGet(i.globalData.url+"tp-base/api/mini-city-ranking/list1",s,(function(a){if(console.log("当前获取的数据==》",a),200==a.data.code){var i=a.data.data.dataType;if(1==i||2==i){var n=a.data.data.itemTypeAndGroup,r=!1;c.data.tagList.forEach((function(t){e&&(t.isSel=!1),n.includes(t.title)?(t.enable=!0,!r&&e&&t.title==n[0]&&(console.log("=====>>>",t.title),c.setData({currentTag:t.title}),t.isSel=!0,r=!0)):t.enable=!1}));var s=a.data.data.page.records?a.data.data.page.records:[];1==c.data.current&&(c.data.rankingList=[]);var o=c.data.rankingList.concat(s);c.setData({dataType:i,cityList:[],tagList:c.data.tagList,rankingList:o}),a.data.data.page.current===a.data.data.page.pages?c.data.hasMoreData=!1:a.data.data.page.current<a.data.data.page.pages&&(c.data.hasMoreData=!0)}else if(3==i){var d=a.data.data.city?a.data.data.city:[],l=[];d.forEach((function(t){var a=t.split("-"),i={city:a[0],province:a[1]};l.push(i)})),c.setData({rankingList:[],cityList:l,dataType:i})}console.log("打印---》》》》》》》》》》》》",c.data.dataType)}else t.showFaileAction(a.data.msg)}))},onLoad:function(t){var a=wx.getStorageSync("city"),i=wx.getStorageSync("province"),e=this.dealProvinceAndCity(i,a);this.setData({areaShow:e.province+e.city,province:e.province,city:e.city}),this.getDataList(!0),this.getChildRank()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1}),this.getDataList(!0),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getDataList())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/cityRanking/cityRanking.js'});require("cta/pages/cityRanking/cityRanking.js");$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'EMBA']])
Z([[2,'!'],[[2,'=='],[[7],[3,'type']],[1,'select']]])
Z([3,'box'])
Z([[2,'=='],[[7],[3,'currentStep']],[1,1]])
Z([[2,'=='],[[7],[3,'type']],[1,'select']])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'MINICOACH']])
Z([[2,'==='],[[6],[[7],[3,'Data']],[3,'fieldBirthday']],[1,'M']])
Z([[2,'!='],[[7],[3,'type']],[1,'select']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CPT']],[[2,'||'],[[2,'=='],[[7],[3,'currentStep']],[1,22]],[[2,'=='],[[7],[3,'type']],[1,'view']]]])
Z([[7],[3,'showCoach']])
Z([[7],[3,'showUmpire']])
Z([[2,'=='],[[7],[3,'currentStep']],[1,9]])
Z(z[9])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CPT']])
Z([[2,'&&'],[[2,'!='],[[7],[3,'type']],[1,'select']],[[2,'=='],[[7],[3,'currentStep']],[1,1]]])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./cta/pages/register/register.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
var tWE=_v()
_(r,tWE)
if(_oz(z,0,e,s,gg)){tWE.wxVkey=1
}
var eXE=_v()
_(r,eXE)
if(_oz(z,1,e,s,gg)){eXE.wxVkey=1
var bYE=_n('view')
var oZE=_v()
_(bYE,oZE)
if(_oz(z,2,e,s,gg)){oZE.wxVkey=1
}
else{oZE.wxVkey=2
var f3E=_v()
_(oZE,f3E)
if(_oz(z,3,e,s,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
}
var c4E=_n('view')
_rz(z,c4E,'class',4,e,s,gg)
var h5E=_v()
_(c4E,h5E)
if(_oz(z,5,e,s,gg)){h5E.wxVkey=1
var o8E=_v()
_(h5E,o8E)
if(_oz(z,6,e,s,gg)){o8E.wxVkey=1
}
var l9E=_v()
_(h5E,l9E)
if(_oz(z,7,e,s,gg)){l9E.wxVkey=1
}
var a0E=_v()
_(h5E,a0E)
if(_oz(z,8,e,s,gg)){a0E.wxVkey=1
}
var tAF=_v()
_(h5E,tAF)
if(_oz(z,9,e,s,gg)){tAF.wxVkey=1
}
o8E.wxXCkey=1
l9E.wxXCkey=1
a0E.wxXCkey=1
tAF.wxXCkey=1
}
var o6E=_v()
_(c4E,o6E)
if(_oz(z,10,e,s,gg)){o6E.wxVkey=1
var eBF=_v()
_(o6E,eBF)
if(_oz(z,11,e,s,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(o6E,bCF)
if(_oz(z,12,e,s,gg)){bCF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
}
var c7E=_v()
_(c4E,c7E)
if(_oz(z,13,e,s,gg)){c7E.wxVkey=1
}
h5E.wxXCkey=1
o6E.wxXCkey=1
c7E.wxXCkey=1
_(bYE,c4E)
var x1E=_v()
_(bYE,x1E)
if(_oz(z,14,e,s,gg)){x1E.wxVkey=1
}
var o2E=_v()
_(bYE,o2E)
if(_oz(z,15,e,s,gg)){o2E.wxVkey=1
var oDF=_v()
_(o2E,oDF)
if(_oz(z,16,e,s,gg)){oDF.wxVkey=1
}
oDF.wxXCkey=1
}
else{o2E.wxVkey=2
var xEF=_v()
_(o2E,xEF)
if(_oz(z,17,e,s,gg)){xEF.wxVkey=1
}
xEF.wxXCkey=1
}
oZE.wxXCkey=1
x1E.wxXCkey=1
o2E.wxXCkey=1
_(eXE,bYE)
}
tWE.wxXCkey=1
eXE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/register/register.wxml'] = [$gwx8_XC_13, './cta/pages/register/register.wxml'];else __wxAppCode__['cta/pages/register/register.wxml'] = $gwx8_XC_13( './cta/pages/register/register.wxml' );
	;__wxRoute = "cta/pages/register/register";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/register/register.js";define("cta/pages/register/register.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=(require("../../../utils/util3"),require("../../../utils/util")),i=function(e,t){if(0==t){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==t)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==t)return e.length<18?"":parseInt(e.substr(16,1))%2==1?"M":"F";if(3==t){var a=new Date,i=a.getFullYear(),n=a.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<i&&n++,n}},n=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{name:"",region:["省"," 市"," 区"],indexIdType:0,arrayIdType:["居民身份证","中国护照","港澳居民来往内地通行证","台湾居民来往大陆通行证","中华人民共和国港澳居民居住证","中华人民共和国台湾居民居住证","外国护照","外国人永久居留身份证（外国人永久居留证）","中华人民共和国外国人工作许可证（A类）","中华人民共和国外国人工作许可证（B类）","中华人民共和国外国人工作许可证（C类）"],indexNational:0,arrayNational:[{label:"汉族",value:"1"},{label:"蒙古族",value:"2"}],indexRegion:36,arrayRegion:[{label:"安哥拉",value:"1"},{label:"阿富汗",value:"2"}],address:"",contacts:"",phone:"",getCaptchaTitle:"获取验证码",sendFlag:!0,currentTime:60,currentItemId:0,currentStep:1,appendFlag:!1,graduateFlag:!1,step2Disable:!0,emba_index:0,embaList:[],username:"",memberInfo:{levelIndex:0,association:"汉族",nationality:"中国",idType:"居民身份证"},showBtrue:!1,showPlayer:!1,showCoach:!1,showUmpire:!1,selectedPlayer:!1,selectedCoach:!1,selectedUmpire:!1,sexArr:["保密","男","女"],levelArr:["请选择","1.0","1.5","2.0","2.5","3.0","3.5","4.0","4.5","5.0","5.5","6.0","7.0"]},onLoad:function(e){var i=this,n=e.partnerId,o=e.clubName,r=e.index,s=e.type,d=wx.getStorageSync("openId");i.setData({partnerId:n,clubName:o,index:r,type:s});var l="用户注册";"select"==s?l="选择运动员":"view"==s&&(l="查看运动员"),wx.setNavigationBarTitle({title:l}),"view"!=s&&"select"!=s||a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/findByVendorIdAndOpenId",{vendorId:n,wxOpenid:d},(function(e){console.log(e.data.data);var t=e.data.data,a=i.data.memberInfo,o=[];null!=t&&t.length>0?(console.log(t),a=t[0],o[0]=a.province,o[1]=a.city,o[2]=a.district):"select"==s&&wx.showModal({title:"提示",content:"您还未注册运动员，点击确认跳转到注册页面。",showCancel:!1,success:function(e){wx.redirectTo({url:"/MyMatch/pages/agreement/agreement?partnerId="+n+"&type=register"})}}),i.setData({lstMemberInfo:t,memberInfo:a,graduateFlag:!!a.coachCertificate,region:o})}))},select:function(e){var t=e.currentTarget.dataset.item,a=getCurrentPages();a[a.length-2].setData({mydata:JSON.stringify(t),index1:this.data.index}),wx.navigateBack({delta:1})},itemTap:function(e){var t=e.currentTarget.dataset.index,a=this.data.memberInfo,i=[];if(this.data.currentItemId!=t){var n=this.data.lstMemberInfo;-1==t?(a={levelIndex:0},i=["省"," 市"," 区"]):(a=n[t],i[0]=a.province,i[1]=a.city,i[2]=a.district),this.setData({currentItemId:t,memberInfo:a,region:i})}},bindRegionChange:function(e){this.setData({region:e.detail.value})},bindPickerChangeNational:function(e){var t=this.data.memberInfo;t.nation=this.data.arrayNational[e.detail.value].label,this.setData({indexNational:e.detail.value,memberInfo:t})},bindPickerChangeRegion:function(e){var t=this.data.memberInfo;t.nationality=this.data.arrayRegion[e.detail.value].label,this.setData({indexRegion:e.detail.value,memberInfo:t})},bindPickerChangeIdType:function(e){this.setData({indexIdType:e.detail.value})},address:function(e){var t=e.detail.value;this.setData({address:t})},contacts:function(e){var t=e.detail.value;this.setData({contacts:t})},phone:function(e){var t=e.detail.value;this.setData({phone:t})},username:function(e){var t=e.detail.value;this.setData({username:t})},password:function(e){var t=e.detail.value;this.setData({password:t})},getPhoneNumber:function(e){var i=this,n=this,o=wx.getSystemInfoSync().SDKVersion;a.compareVersion(o,"2.19.2")>=0?a.requestGet(t.globalData.url+"tp-base/api/getPhoneNumber",{code:e.detail.code},(function(e){console.log(e);var t=n.data.memberInfo,a=e.data.phone_info;if(a&&a.phoneNumber){t.mobile=a.phoneNumber;var o=!0;"CPT"==i.data.partnerId&&t.name&&t.idNumber&&t.mobile&&/^1[3456789]\d{9}$/.test(t.mobile)&&(o=!1),n.setData({memberInfo:t,step2Disable:o})}})):(wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),console.log(e.detail.code))},submit:function(){var e=this.data.memberInfo,i=this.data.partnerId,o=this.data.appendFlag;if(n(e.name,"请填写姓名")&&n(e.mobile,"请填写手机号")&&n(e.sex,"请选择性别")&&n(e.birthday,"请填写生日")&&("省"!=this.data.region[0]&&"市"!=this.data.region[0]&&"区"!=this.data.region[0]||n(null,"请选择常住地"))&&n(e.unit,"请填写职业")){if("CPT"==i);else if("MINICOACH"==i&&!n(e.idNumber,"请填写身份证号"))return;var r=wx.getStorageSync("openId"),s=wx.getStorageSync("unionid");e.wxOpenid=r,e.wxUnionid=s,e.vendorId=this.data.partnerId,e.club=this.data.clubName,e.selectedPlayer=!o,e.selectedCoach=this.data.showCoach,e.selectedUmpire=this.data.showUmpire,e.province=this.data.region[0],e.city=this.data.region[1],e.address=this.data.region[2],a.post(t.globalData.url+"tp-base/api/member/submit",e,(function(e){console.log(e),200==e.data.code?wx.showModal({content:"保存成功！",showCancel:!1,success:function(e){e.confirm&&wx.navigateBack()}}):wx.showModal({content:e.data.msg,showCancel:!1,success:function(e){e.confirm}})}),(function(e){console.error("加载失败"+e.errMsg)}),"正在加载...",!1)}},sq:function(){var e=this;wx.login({success:function(a){var i=a.code;wx.getUserInfo({success:function(a){e.userInfo=a.userInfo;var n=a.iv,o=a.encryptedData,r={code:i,avatarUrl:a.userInfo.avatarUrl,nickName:a.userInfo.nickName,gender:a.userInfo.gender,province:a.userInfo.province,city:a.userInfo.city};wx.request({url:t.globalData.url+"tp-base/api/login",method:"post",data:r,header:{"content-type":"application/json"},success:function(e){wx.setStorageSync("unionid",e.data.user.wxUnionid),t.globalData.openid=e.data.openid,wx.setStorageSync("openId",e.data.openid),t.globalData.sessionkey=e.data.session_key,t.updateUserInfo(e,n,o)}})}})}})},inputValue:function(e){console.log(e);var t=e.currentTarget.id,a=e.detail.value,n=this.data.memberInfo;if("fieldName"===t)n.name=a;else if("fieldIdcard"===t){if(n.idNumber=a,i(a,0)){var o=i(a,1),r=i(a,2),s=i(a,3);n.birthday=o,n.sex=r,n.old=s}}else"fieldSex"===t?n.sex=a:"fieldBirthday"===t?n.birthday=a:"fieldMobile"===t?n.mobile=a:"fieldCaptcha"===t?n.captcha=a:"fieldWxAccount"===t?n.wxAccount=a:"fieldEmail"===t?n.email=a:"fieldHand"===t?n.hand=a:"fieldRegion"===t?(console.log("fieldRegion======="+a[0]),n.province=a[0],n.city=a[1],n.district=a[2],this.setData({region:e.detail.value})):"fieldUnit"===t?n.unit=a:"fieldLevel"===t?(n.levelIndex=a,n.level=this.data.levelArr[a]):"fieldAddress"===t?n.address=a:"fieldParentName"===t?n.parentName=a:"fieldParentMobile"===t?n.parentMobile=a:"fieldCoachName"===t?n.coachName=a:"fieldCoachMobile"===t?n.coachMobile=a:"photoUrl"===t?this.uploader("photoUrl"):"idcardFrontpicUrl"===t?this.uploader("idcardFrontpicUrl"):"idcardBackpicUrl"===t?this.uploader("idcardBackpicUrl"):"fieldGraduateSchool"===t?n.graduateSchool=a:"fieldExaminationResult"===t?n.examinationResult=a:"fieldGraduateDate"===t?n.graduateDate=a:"fieldEmbaRegtime"===t?n.embaRegtime=a:"coachCertificate"===t?this.uploader("coachCertificate"):"admissionLetterUrl"===t?this.uploader("admissionLetterUrl"):"umpireCertificate"===t&&this.uploader("umpireCertificate");var d=!0;"CPT"==this.data.partnerId&&n.name&&n.idNumber&&n.mobile&&/^1[3456789]\d{9}$/.test(n.mobile)&&(d=!1),this.setData({memberInfo:n,step2Disable:d})},bindPickerChangeEmba:function(e){var t=e.detail.value,a=this.data.memberInfo,i=this.data.embaList;a.graduateSchool=i[t].dictValue,this.setData({emba_index:t,memberInfo:a})},gotoStep2:function(){var e=this,i=this.data.memberInfo,n=!1;i.vendorId=this.data.partnerId,a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/getOne",i,(function(t){if(console.log("gotoStep2",t),"200"==t.data.code){t.data.data.id&&(console.log("已经注册，更新openid"),i=t.data.data,n=!0);var a=wx.getStorageSync("openId"),o=wx.getStorageSync("unionid");i.wxOpenid=a,i.wxUnionid=o,e.setData({memberInfo:i,currentStep:2,appendFlag:n})}else wx.showToast({title:"查询失败："+t.data.msg,icon:"none",duration:1500})}))},getCaptcha:function(){var e=this,i=e.data.memberInfo,n=i.mobile;return""==n?(wx.showToast({title:"请填写手机号",icon:"none",duration:1500}),!1):/^1[3456789]\d{9}$/.test(n)?void a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/sendValidate?phone="+n,{},(function(t){console.log(t),"200"==t.data.code?(i.smsId=t.data.data.id,e.setData({memberInfo:i,sendFlag:!1}),e.timer()):wx.showToast({title:"获取验证码失败："+t.data.msg,icon:"none",duration:1500})})):(wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1)},timer:function(){var e,t=this,a=t.data.currentTime;t.setData({time:a+"秒",disabled:!0}),e=setInterval((function(){t.setData({time:a-1+" 秒"}),--a<=0&&(clearInterval(e),t.setData({getCaptchaTitle:"重新获取",currentTime:60,sendFlag:!0}))}),1e3)},uploader:function(a){var i=this,n=this.data.memberInfo;wx.chooseImage({count:1,sizeType:["original"],sourceType:["album","camera"],success:function(o){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var r=0;r<o.tempFiles.length;r++)if(o.tempFiles[r].size>25e6)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;wx.uploadFile({url:t.globalData.url+"blade-resource/oss/endpoint/check-put-file",filePath:o.tempFilePaths[0],name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){400===(e=JSON.parse(e.data)).code?wx.showToast({title:e.msg,icon:"none",duration:2e3}):("photoUrl"==a?n.photoUrl=e.data.link:"picIdcardFrontUrl"==a?n.picIdcardFrontUrl=e.data.link:(n[a]=e.data.link,console.log("memberInfo[picId] = ",n[a])),i.setData({memberInfo:n,graduateFlag:!!n.coachCertificate}))}})}})},selectRole:function(e){var t=e.currentTarget.dataset.role;"player"==t||("coach"==t?this.setData({showCoach:!this.data.showCoach}):"umpire"==t&&this.setData({showUmpire:!this.data.showUmpire}))},contact:function(e){e.currentTarget.dataset.type;if(wx.openCustomerServiceChat){wx.openCustomerServiceChat({extInfo:{url:"https://work.weixin.qq.com/kfid/kfc31efc7be57e572de"},corpId:"ww4bc840813b321e15",success:function(e){}})}else wx.showModal({title:"提示",content:"当前微信版本过低，请升级到最新微信版本后重试。或者联系业务客服"})},onShow:function(){var e=this;wx.getSetting({success:function(t){t.authSetting["scope.userInfo"]?(e.setData({showBtrue:!1}),e.sq()):e.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/register/register.js'});require("cta/pages/register/register.js");$gwx8_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_14 || [];
function gz$gwx8_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'=='],[[7],[3,'activityType']],[1,'五进活动']],[[2,'=='],[[7],[3,'activityType']],[1,'创新活动']]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'activityType']],[1,'五进活动']],[[7],[3,'fiveActivity']],[[7],[3,'innovateActivity']]])
Z([3,'index'])
Z([[2,'=='],[[7],[3,'activityType']],[1,'五进活动']])
Z([[7],[3,'showBigV']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_14=true;
var x=['./cta/pages/submitActivityRecords/submitActivityRecords.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_14_1()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
var hIF=_v()
_(fGF,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_v()
_(lMF,tOF)
if(_oz(z,3,oLF,cKF,gg)){tOF.wxVkey=1
}
tOF.wxXCkey=1
return lMF
}
hIF.wxXCkey=2
_2z(z,1,oJF,e,s,gg,hIF,'item','index','index')
}
var cHF=_v()
_(r,cHF)
if(_oz(z,4,e,s,gg)){cHF.wxVkey=1
}
fGF.wxXCkey=1
cHF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/submitActivityRecords/submitActivityRecords.wxml'] = [$gwx8_XC_14, './cta/pages/submitActivityRecords/submitActivityRecords.wxml'];else __wxAppCode__['cta/pages/submitActivityRecords/submitActivityRecords.wxml'] = $gwx8_XC_14( './cta/pages/submitActivityRecords/submitActivityRecords.wxml' );
	;__wxRoute = "cta/pages/submitActivityRecords/submitActivityRecords";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/submitActivityRecords/submitActivityRecords.js";define("cta/pages/submitActivityRecords/submitActivityRecords.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{organizationId:"",organizationName:"",activityId:"",activityTitle:"",currentDate:"",activityDateList:[],activityType:"",activityTypeList:["五进活动","创新活动","赛事","培训"],fiveActivity:[{title:"家庭"},{title:"学校"},{title:"乡村"},{title:"社区"},{title:"幼儿园"}],innovateActivity:[{title:"进街区"},{title:"进商圈"},{title:"进景区（公园）"}],activityArea:"",activityProvince:"",activityCity:"",activityAreaDesc:"",participantsPeople:"",mediaCoverage:[{title:"全国性媒体报道"},{title:"省市级媒体"},{title:"自媒体等其他"}],activitytDesc:"",showBigV:!1,descLength:0,localImgList:[],images:[]},itemImgClose:function(t){var i=t.currentTarget.dataset.index;this.data.images.splice(i,1);this.setData({images:this.data.images})},uploadImg:function(){var t=this;wx.chooseMedia({count:9,mediaType:["image"],sourceType:["album","camera"],sizeType:["compressed"],success:function(i){console.log("chooseMedia-------\x3e",i),wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500}),t.compressImage(i.tempFiles)}})},compressImage:function(t){t.forEach((function(t){wx.compressImage({src:t.tempFilePath,quality:20,success:function(i){"compressImage:ok"==i.errMsg&&(t.tempFilePath=i.tempFilePath)}})})),console.log("wekk____ffff>",t),this.data.localImgList=t,this.uploadFiles()},uploadFiles:function(){var i=this;0!=this.data.localImgList.length&&wx.uploadFile({url:getApp().globalData.url+"blade-resource/oss/endpoint/check-compress-put-file?basepath=tourstrategy",filePath:i.data.localImgList[0].tempFilePath,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){var a=JSON.parse(t.data);if(200===a.code){var e=a.data.link;console.log("图片地址：",e),i.data.images.push(e),i.setData({images:i.data.images}),i.data.localImgList.length>0&&(i.data.localImgList.splice(0,1),i.uploadFiles())}else wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})},fail:function(t){wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})}})},closeBigV:function(){this.setData({showBigV:!1,activitytDesc:this.data.activitytDesc})},openBigV:function(){this.setData({showBigV:!0,activitytDesc:this.data.activitytDesc})},activityDescInput:function(t){this.data.activitytDesc=t.detail.value;this.setData({descLength:this.data.activitytDesc.length})},inputMediaCoverage:function(t){var i=t.currentTarget.dataset.index;this.data.mediaCoverage[i].urls=t.detail.value},inputMediaCoverageCount:function(t){var i=t.currentTarget.dataset.index;this.data.mediaCoverage[i].count=t.detail.value},selMediaCoverageTypeTag:function(t){var i=t.currentTarget.dataset.index;this.data.mediaCoverage.forEach((function(t,a){i==a&&(t.isSel=!t.isSel,t.isSel||(t.count="",t.urls=""))}));this.setData({mediaCoverage:this.data.mediaCoverage})},inputParticipantsPeople:function(t){this.data.participantsPeople=parseInt(t.detail.value)},areaDescInput:function(t){this.data.activityAreaDesc=t.detail.value},changeArea:function(t){console.log(t.detail.value);var i=t.detail.value,a=i[0],e="";i.length>=2&&(e=i[1]),this.setData({activityArea:a+e,activityProvince:a,activityCity:e})},inputTypeTagCount:function(t){var i=t.currentTarget.dataset.index,a=t.detail.value;"五进活动"==this.data.activityType?this.data.fiveActivity[i].count=parseInt(a):"创新活动"==this.data.activityType&&(this.data.innovateActivity[i].count=parseInt(a))},selActivityTypeTag:function(t){var i=t.currentTarget.dataset.type,a=t.currentTarget.dataset.index;"五进活动"==i?this.data.fiveActivity.forEach((function(t,i){a==i&&(t.isSel=!t.isSel,t.isSel||(t.count=""))})):"创新活动"==i&&this.data.innovateActivity.forEach((function(t,i){a==i&&(t.isSel=!t.isSel,t.isSel||(t.count=""))}));this.setData({fiveActivity:this.data.fiveActivity,innovateActivity:this.data.innovateActivity})},activityTypeSel:function(t){console.log(t.detail.value);var i=this.data.activityTypeList[parseInt(t.detail.value)];console.log("===>",i),this.setData({activityType:i}),"五进活动"==i?this.data.innovateActivity=[{title:"进街区"},{title:"进商圈"},{title:"进景区（公园）"}]:"创新活动"==i&&(this.data.fiveActivity=[{title:"家庭"},{title:"学校"},{title:"乡村"},{title:"社区"},{title:"幼儿园"}]);this.setData({fiveActivity:this.data.fiveActivity,innovateActivity:this.data.innovateActivity})},delDate:function(t){var i=t.currentTarget.dataset.index;this.data.activityDateList.splice(i,1);this.setData({activityDateList:this.data.activityDateList})},selDate:function(t){var i={title:t.detail.value};this.data.activityDateList.push(i);this.setData({activityDateList:this.data.activityDateList})},inputRecordTitle:function(t){this.data.activityTitle=t.detail.value},pushBtnAction:function(){var t={applicantOpenid:wx.getStorageSync("openId"),organizationId:this.data.organizationId,organizationName:this.data.organizationName,applicantName:this.data.applicantName};if(this.data.activityId&&(t.id=this.data.activityId),this.data.activityTitle)if(t.activityTitle=this.data.activityTitle,0!=this.data.activityDateList.length){var a=[];if(this.data.activityDateList.forEach((function(t){a.push(t.title)})),t.activityDate=a[0],t.activityDays=a.join(","),this.data.activityType){if(t.activityType=this.data.activityType,"五进活动"==this.data.activityType){var e="请先勾选五进活动类型",n="",o=[];if(this.data.fiveActivity.forEach((function(i){if(i.isSel){if(e="",!(i.count>0))return n="请填写"+i.title+"数量",!1;o.push(i.title),"家庭"==i.title?t.familyCount=i.count:"学校"==i.title?t.schoolCount=i.count:"乡村"==i.title?t.villageCount=i.count:"社区"==i.title?t.communityCount=i.count:"幼儿园"==i.title&&(t.kindergartenCount=i.count)}})),e)return void i.showFaileAction(e);if(n)return void i.showFaileAction(n);t.quinaryActivityType=o.join(",")}if("创新活动"==this.data.activityType){o=[];if(this.data.innovateActivity.forEach((function(t){t.isSel&&o.push(t.title)})),!(o.length>0))return void i.showFaileAction("请先勾选创新活动类型");t.innovateActivityType=o.join(",")}if(this.data.activityArea)if(t.province=this.data.activityProvince,t.city=this.data.activityCity,this.data.activityAreaDesc)if(t.address=this.data.activityAreaDesc,this.data.participantsPeople&&0!=this.data.participantsPeople){t.participantsCount=this.data.participantsPeople;var c="",s=[];if(this.data.mediaCoverage.forEach((function(i){if(i.isSel)if(s.push(i.title),i.count>0&&i.urls)"全国性媒体报道"==i.title?(t.nationalMediaCount=i.count,t.nationalMediaUrl=i.urls):"省市级媒体"==i.title?(t.cityMediaCount=i.count,t.cityMediaUrl=i.urls):"自媒体等其他"==i.title&&(t.selfMediaCount=i.count,t.selfMediaUrl=i.urls);else{if(console.log("勾选了，但是数量和链接不符合",i.count,"----",i.urls,"-----",i.hasOwnProperty("count")),!i.hasOwnProperty("count")||i.count<=0)return c="请先填写"+i.title+"数量",!1;if(!i.hasOwnProperty("urls")||!i.urls)return c="请先填写"+i.title+"链接",!1}})),s.length>0){if(c)return void i.showFaileAction(c);t.mediaInnovateActivityType=s.join(",")}if(this.data.activitytDesc)if(t.describeInfo=this.data.activitytDesc,0!=this.data.images.length){var l=[];this.data.images.forEach((function(t){var i={photoUrl:t};l.push(i)})),t.photos=l,t.approveStatus="已提交",console.log("最终数据---\x3e",t),this.upLoadData(t,!1)}else i.showFaileAction("请添加活动图片");else i.showFaileAction("请输入活动简介")}else i.showFaileAction("请输入参与人数");else i.showFaileAction("请输入详细地址");else i.showFaileAction("请先选择省市")}else i.showFaileAction("请先选择活动类型")}else i.showFaileAction("请先选择活动日期");else i.showFaileAction("请先填写活动名称")},saveCaogaoAction:function(){var t={applicantOpenid:wx.getStorageSync("openId"),organizationId:this.data.organizationId,organizationName:this.data.organizationName,applicantName:this.data.applicantName};if(t=this.emptyNil(t),this.data.activityId&&(t.id=this.data.activityId),this.data.activityTitle){if(t.activityTitle=this.data.activityTitle,this.data.activityDateList.length>0){var a=[];this.data.activityDateList.forEach((function(t){a.push(t.title)})),t.activityDate=a[0],t.activityDays=a.join(",")}if(this.data.activityType&&(t.activityType=this.data.activityType),"五进活动"==this.data.activityType){var e=[];this.data.fiveActivity.forEach((function(i){i.isSel&&(e.push(i.title),i.count>0&&("家庭"==i.title?t.familyCount=i.count:"学校"==i.title?t.schoolCount=i.count:"乡村"==i.title?t.villageCount=i.count:"社区"==i.title?t.communityCount=i.count:"幼儿园"==i.title&&(t.kindergartenCount=i.count)))})),e.length>0&&(t.quinaryActivityType=e.join(","))}if("创新活动"==this.data.activityType){e=[];this.data.innovateActivity.forEach((function(t){t.isSel&&e.push(t.title)})),e.length>0&&(t.innovateActivityType=e.join(","))}this.data.activityArea&&(t.province=this.data.activityProvince,t.city=this.data.activityCity),this.data.activityAreaDesc&&(t.address=this.data.activityAreaDesc),this.data.participantsPeople>0&&(t.participantsCount=this.data.participantsPeople);var n=!1,o=[];if(this.data.mediaCoverage.forEach((function(i){i.isSel&&(n=!0,o.push(i.title),i.count>0&&("全国性媒体报道"==i.title?t.nationalMediaCount=i.count:"省市级媒体"==i.title?t.cityMediaCount=i.count:"自媒体等其他"==i.title&&(t.selfMediaCount=i.count)),i.urls&&("全国性媒体报道"==i.title?t.nationalMediaUrl=i.urls:"省市级媒体"==i.title?t.cityMediaUrl=i.urls:"自媒体等其他"==i.title&&(t.selfMediaUrl=i.urls)))})),n&&(t.mediaInnovateActivityType=o.join(",")),this.data.activitytDesc&&(t.describeInfo=this.data.activitytDesc),this.data.images.length>0){var c=[];this.data.images.forEach((function(t){var i={photoUrl:t};c.push(i)})),t.photos=c}t.approveStatus="草稿",console.log("草稿数据---\x3e",t),this.upLoadData(t,!0)}else i.showFaileAction("请先填写活动名称")},emptyNil:function(t){return t.activityTitle="",t.activityDate="",t.activityDays="",t.activityType="",t.quinaryActivityType="",t.innovateActivityType="",t.familyCount="",t.schoolCount="",t.villageCount="",t.communityCount="",t.kindergartenCount="",t.province="",t.city="",t.address="",t.participantsCount="",t.mediaInnovateActivityType="",t.nationalMediaCount="",t.cityMediaCount="",t.selfMediaCount="",t.nationalMediaUrl="",t.cityMediaUrl="",t.selfMediaUrl="",t.describeInfo="",t.photos=[],t},upLoadData:function(t,e){a.post(getApp().globalData.url+"tp-base/api/mini-activity-info/add",t,(function(t){console.log("westson---\x3e提交小网球活动接口调用",t.data),200==t.data.code?(e?i.showSucAction("保存成功"):i.showSucAction("提交成功"),setTimeout((function(){var t=getCurrentPages();t[t.length-2].getPageData(),wx.navigateBack()}),1e3)):e?i.showFaileAction("保存失败，请稍后再试"):i.showFaileAction("提交失败，请稍后再试")}))},getActivityData:function(){var t=this,i=wx.getStorageSync("openId");a.requestGet(getApp().globalData.url+"tp-base/api/mini-activity-info/draft/"+i+"/"+this.data.organizationId,{},(function(i){if(console.log("获取活动记录---》",i),200==i.data.code&&i.data.data.id){var a=i.data.data,e=[];if(a.activityDays)a.activityDays.split(",").forEach((function(t){var i={title:t};e.push(i)}));var n=a.quinaryActivityType;n&&t.data.fiveActivity.forEach((function(t){n.includes(t.title)&&(t.isSel=!0,"家庭"==t.title?t.count=a.familyCount>0?a.familyCount:"":"学校"==t.title?t.count=a.schoolCount>0?a.schoolCount:"":"乡村"==t.title?t.count=a.villageCount>0?a.villageCount:"":"社区"==t.title?t.count=a.communityCount>0?a.communityCount:"":"幼儿园"==t.title&&(t.count=a.kindergartenCount>0?a.kindergartenCount:""))}));var o=a.innovateActivityType;o&&t.data.innovateActivity.forEach((function(t){o.includes(t.title)&&(t.isSel=!0)}));var c=a.mediaInnovateActivityType;c&&t.data.mediaCoverage.forEach((function(t){c.includes(t.title)&&(t.isSel=!0,"全国性媒体报道"==t.title?(t.count=a.nationalMediaCount>0?a.nationalMediaCount:"",t.urls=a.nationalMediaUrl?a.nationalMediaUrl:""):"省市级媒体"==t.title?(t.count=a.cityMediaCount>0?a.cityMediaCount:"",t.urls=a.cityMediaUrl?a.cityMediaUrl:""):"自媒体等其他"==t.title&&(t.count=a.selfMediaCount>0?a.selfMediaCount:"",t.urls=a.selfMediaUrl?a.selfMediaUrl:""))}));var s=a.photos,l=[];s.length>0&&s.forEach((function(t){l.push(t.photoUrl)})),t.setData({activityId:a.id,activityTitle:a.activityTitle,activityDateList:e,activityType:a.activityType,fiveActivity:t.data.fiveActivity,innovateActivity:t.data.innovateActivity,activityArea:a.province+a.city,activityProvince:a.province,activityCity:a.city,activityAreaDesc:a.address,participantsPeople:a.participantsCount>0?a.participantsCount:"",mediaCoverage:t.data.mediaCoverage,activitytDesc:a.describeInfo,showBigV:!1,descLength:a.describeInfo?a.describeInfo.length:0,images:l})}}))},onLoad:function(t){this.setData({currentDate:i.getNowFormatDate(),organizationId:t.unitId,organizationName:t.unitName,applicantName:t.userName}),this.getActivityData()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/submitActivityRecords/submitActivityRecords.js'});require("cta/pages/submitActivityRecords/submitActivityRecords.js");$gwx8_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_15 || [];
function gz$gwx8_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cellContent'])
Z([3,'background:white;position:relative;'])
Z([[7],[3,'logoUrl']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_15=true;
var x=['./cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_15_1()
var bQF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,2,e,s,gg)){oRF.wxVkey=1
}
var xSF=_v()
_(bQF,xSF)
if(_oz(z,3,e,s,gg)){xSF.wxVkey=1
}
oRF.wxXCkey=1
xSF.wxXCkey=1
_(r,bQF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'] = [$gwx8_XC_15, './cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'];else __wxAppCode__['cta/pages/tgBecomeUnits/tgBecomeUnits.wxml'] = $gwx8_XC_15( './cta/pages/tgBecomeUnits/tgBecomeUnits.wxml' );
	;__wxRoute = "cta/pages/tgBecomeUnits/tgBecomeUnits";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgBecomeUnits/tgBecomeUnits.js";define("cta/pages/tgBecomeUnits/tgBecomeUnits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../utils/fdUtil"),o=require("../../../utils/util");Page({data:{from:"",id:"",name:"",type:"合作单位",logoUrl:"",province:"",city:"",address:"",corporationName:"",corporationGender:"",corporationIdcard:"",corporationEducation:"",corporationTel:"",directorName:"",directorGender:"",directorIdcard:"",directorEducation:"",directorTel:"",companyCode:"",describeInfo:"",sexList:["男","女"],eduList:["博士研究生","硕士研究生","本科","专科","高中","初中","其他"],descLength:0},descInput:function(t){this.data.describeInfo=t.detail.value;this.setData({descLength:this.data.describeInfo.length})},eduTypeSel:function(t){var a=this.data.eduList[parseInt(t.detail.value)];this.setData({corporationEducation:a})},sexTypeSel:function(t){var a=t.currentTarget.dataset.type,o=this.data.sexList[parseInt(t.detail.value)];"法人"==a?this.setData({corporationGender:o}):this.setData({directorGender:o})},selectImg:function(){var t=this;wx.chooseMedia({count:1,mediaType:["image"],sourceType:["album","camera"],success:function(a){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});var o=a.tempFiles[0].tempFilePath;console.log("localPath-------\x3e",o),t.uploadFiles(o)}})},uploadFiles:function(a){var o=this;wx.uploadFile({url:getApp().globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tourstrategy",filePath:a,name:"file",header:t({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(t){var a=JSON.parse(t.data);if(200===a.code){var e=a.data.link;console.log("图片地址：",e),o.setData({logoUrl:e})}else wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})},fail:function(t){wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})}})},delImg:function(){this.setData({logoUrl:""})},changeArea:function(t){console.log(t.detail.value);var a=t.detail.value,o=a[0],e="";a.length>=2&&(e=a[1]),this.setData({province:o,city:e})},myInputAction:function(t){var a=t.currentTarget.dataset.type,o=t.detail.value;"name"==a?this.data.name=o:"address"==a?this.data.address=o:"corporationName"==a?this.data.corporationName=o:"corporationIdcard"==a?this.data.corporationIdcard=o:"corporationTel"==a?this.data.corporationTel=o:"directorName"==a?this.data.directorName=o:"directorIdcard"==a?this.data.directorIdcard=o:"directorEducation"==a?this.data.directorEducation=o:"directorTel"==a?this.data.directorTel=o:"companyCode"==a&&(this.data.companyCode=o)},pushBtnAction:function(){this.data.name?this.data.province&&this.data.address?this.data.corporationName?this.data.corporationGender?this.data.corporationIdcard?a.checkIdCard(this.data.corporationIdcard,0)?this.data.corporationEducation?this.data.corporationTel?this.data.directorName?this.data.directorGender?this.data.directorIdcard?a.checkIdCard(this.data.directorIdcard,0)?this.data.directorEducation?this.data.directorTel?this.data.companyCode?this.data.companyCode.length>20?a.showFaileAction("请输入正确的代码"):(console.log("===>",this.data),this.upServer()):a.showFaileAction("请输入组织机构代码"):a.showFaileAction("请输入负责人联系电话"):a.showFaileAction("请输入负责人职务"):a.showFaileAction("请输入正确的身份证号码"):a.showFaileAction("请输入负责人身份证号码"):a.showFaileAction("请选择负责人性别"):a.showFaileAction("请输入负责人姓名"):a.showFaileAction("请输入法人联系电话"):a.showFaileAction("请选择法人最高学历"):a.showFaileAction("请输入正确的身份证号码"):a.showFaileAction("请输入法人身份证号码"):a.showFaileAction("请选择法人性别"):a.showFaileAction("请输入法人姓名"):a.showFaileAction("请完善通讯地址"):a.showFaileAction("请输入单位名称")},upServer:function(){var t=this,e={userOpenid:wx.getStorageSync("openId"),name:this.data.name,type:this.data.type,logoUrl:this.data.logoUrl,province:this.data.province,city:this.data.city,address:this.data.address,corporationName:this.data.corporationName,corporationGender:this.data.corporationGender,corporationIdcard:this.data.corporationIdcard,corporationEducation:this.data.corporationEducation,corporationTel:this.data.corporationTel,directorName:this.data.directorName,directorGender:this.data.directorGender,directorIdcard:this.data.directorIdcard,directorEducation:this.data.directorEducation,directorTel:this.data.directorTel,companyCode:this.data.companyCode,describeInfo:this.data.describeInfo};"edit"==this.data.from&&(console.log("编辑---\x3e",this.data.id),e.id=this.data.id),o.post(getApp().globalData.url+"tp-base/api/mini-promoter-info/add",e,(function(o){console.log("westson---\x3e提交推广合作单位接口调用",o.data),200==o.data.code?("edit"==t.data.from?a.showSucAction("提交成功"):a.showSucAction("注册成功"),setTimeout((function(){var t=getCurrentPages();t[t.length-2].getPageData(),wx.navigateBack()}),500)):a.showFaileAction(o.data.msg)}))},getSelfData:function(){var t=this,e=wx.getStorageSync("openId");o.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+e+"/合作单位",{},(function(o){if(console.log("自己的数据==》",o),200==o.data.code){var e=o.data.data;e.id&&t.setData({id:e.id,name:e.name,logoUrl:e.logoUrl,province:e.province,city:e.city,address:e.address,corporationName:e.corporationName,corporationGender:e.corporationGender,corporationIdcard:e.corporationIdcard,corporationEducation:e.corporationEducation,corporationTel:e.corporationTel,directorName:e.directorName,directorGender:e.directorGender,directorIdcard:e.directorIdcard,directorEducation:e.directorEducation,directorTel:e.directorTel,companyCode:e.companyCode,describeInfo:e.describeInfo,descLength:e.describeInfo.length})}else a.showFaileAction(o.data.msg)}))},onLoad:function(t){var a=t.from;"edit"==a&&(this.setData({from:a}),this.getSelfData())},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgBecomeUnits/tgBecomeUnits.js'});require("cta/pages/tgBecomeUnits/tgBecomeUnits.js");$gwx8_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_16 || [];
function gz$gwx8_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cellContent'])
Z([3,'background:white;position:relative;'])
Z([[7],[3,'logoUrl']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_16=true;
var x=['./cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_16_1()
var fUF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,2,e,s,gg)){cVF.wxVkey=1
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,3,e,s,gg)){hWF.wxVkey=1
}
cVF.wxXCkey=1
hWF.wxXCkey=1
_(r,fUF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'] = [$gwx8_XC_16, './cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'];else __wxAppCode__['cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml'] = $gwx8_XC_16( './cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.wxml' );
	;__wxRoute = "cta/pages/tgBecomeVolunteers/tgBecomeVolunteers";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js";define("cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{from:"",id:"",type:"志愿者",logoUrl:"",province:"",city:"",address:"",name:"",volunteerGender:"",volunteerIdcard:"",volunteerEducation:"",volunteerTel:"",volunteerEmail:"",describeInfo:"",sexList:["男","女"],eduList:["研究生及以上","大学本科","大学专科","高中/职中","初中","其他"],volunteerNation:"",nationList:["汉族","满族","蒙古族","回族","藏族","维吾尔族","苗族","彝族","壮族","布依族","侗族","瑶族","白族","土家族","哈尼族","哈萨克族","傣族","黎族","傈僳族","佤族","畲5族","高山族","拉祜族","水族","东乡族","纳西族","景颇族","柯尔克孜族","土族","达斡尔族","仫佬族","羌族","布朗族","撒拉族","毛南族","仡佬族","锡伯族","阿昌族","普米族","朝鲜族","塔吉克族","怒族","乌孜别克族","俄罗斯族","鄂温克族","德昂族","保安族","裕固族","京族","塔塔尔族","独龙族","鄂伦春族","赫哲族","门巴族","珞巴族","基诺族"],volunteerVocation:"",workList:["市场/销售/商务","行政","产品/运营人员","财务/会计/出纳/审计","律师/法务","服务业人员","农林牧渔劳动者全职家庭主妇/夫","离休/退休","老师","科研人员","采购","人力","个体经营者","企业管理者设计从业者","技术开发/工程师","工人劳动者","自由职业","学生","医护人员","党政机关人员","其他"],descLength:0,expList:[{title:"有网球经验"},{title:"有网球行业从业经验"},{title:"都没有"}],areaList:[{title:"进家庭"},{title:"进幼儿园"},{title:"进校园"},{title:"进社区"},{title:"进乡村"}],serverList:[{title:"无"},{title:"1-10/小时"},{title:"10-100/小时"},{title:"100小时以上"}],volunteerServiceExperience:"",volunteerServiceArea:"",tennisExperience:""},descInput:function(e){this.data.describeInfo=e.detail.value;this.setData({descLength:this.data.describeInfo.length})},selOptionItem:function(e){var t=e.currentTarget.dataset.index,a=e.currentTarget.dataset.type,i=[];"option1"==a?i=this.data.expList:"option2"==a&&(i=this.data.areaList);i.forEach((function(e,a){t==a&&(e.isSel=!e.isSel)})),"option1"==a?this.setData({expList:this.data.expList}):"option2"==a&&this.setData({areaList:this.data.areaList})},selItem:function(e){var t=e.currentTarget.dataset.index;this.data.serverList.forEach((function(e,a){e.isSel=!1,t==a&&(e.isSel=!0)}));this.setData({serverList:this.data.serverList})},eduTypeSel:function(e){var t=this.data.eduList[parseInt(e.detail.value)];this.setData({volunteerEducation:t})},nationSel:function(e){var t=this.data.nationList[parseInt(e.detail.value)];this.setData({volunteerNation:t})},workSel:function(e){var t=this.data.workList[parseInt(e.detail.value)];this.setData({volunteerVocation:t})},sexTypeSel:function(e){var t=this.data.sexList[parseInt(e.detail.value)];this.setData({volunteerGender:t})},selectImg:function(){var e=this;wx.chooseMedia({count:1,mediaType:["image"],sourceType:["album","camera"],success:function(t){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});var a=t.tempFiles[0].tempFilePath;console.log("localPath-------\x3e",a),e.uploadFiles(a)}})},uploadFiles:function(t){var a=this;wx.uploadFile({url:getApp().globalData.url+"blade-resource/oss/endpoint/check-put-file?basepath=tourstrategy",filePath:t,name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){var t=JSON.parse(e.data);if(200===t.code){var i=t.data.link;console.log("图片地址：",i),a.setData({logoUrl:i})}else wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})},fail:function(e){wx.showToast({title:"上传图片失败",icon:"none",duration:2e3})}})},delImg:function(){this.setData({logoUrl:""})},changeArea:function(e){console.log(e.detail.value);var t=e.detail.value,a=t[0],i="";t.length>=2&&(i=t[1]),this.setData({province:a,city:i})},myInputAction:function(e){var t=e.currentTarget.dataset.type,a=e.detail.value;"name"==t?this.data.name=a:"address"==t?this.data.address=a:"volunteerIdcard"==t?this.data.volunteerIdcard=a:"volunteerTel"==t?this.data.volunteerTel=a:"volunteerEmail"==t&&(this.data.volunteerEmail=a)},endInputIdcard:function(e){var a=e.detail.value;if(a){t.checkIdCard(a,0);if(t.checkIdCard(a,0)){var i=a.substring(6,10),n=(new Date).getFullYear()-parseInt(i);this.setData({ageGroup:n}),console.log("===>>>",n)}else t.showFaileAction("请输入正确的身份证号码")}},pushBtnAction:function(){if(this.data.name)if(this.data.volunteerIdcard)if(t.checkIdCard(this.data.volunteerIdcard,0))if(this.data.volunteerGender)if(this.data.volunteerNation)if(this.data.volunteerEducation)if(this.data.province&&this.data.address)if(this.data.volunteerEmail)if(this.data.volunteerTel)if(this.data.volunteerVocation){var e=[];if(this.data.expList.forEach((function(t){t.isSel&&e.push(t.title)})),e.length>0&&(this.data.volunteerServiceExperience=e.join(",")),this.data.volunteerServiceExperience){var a=[];if(this.data.areaList.forEach((function(e){e.isSel&&a.push(e.title)})),a.length>0&&(this.data.volunteerServiceArea=a.join(",")),this.data.volunteerServiceArea){var i=[];this.data.serverList.forEach((function(e){e.isSel&&i.push(e.title)})),i.length>0&&(this.data.tennisExperience=i.join(",")),this.data.tennisExperience?(console.log("===>",this.data),this.upServer()):t.showFaileAction("请选择服务经验")}else t.showFaileAction("请选择服务领域")}else t.showFaileAction("请选择网球基础和从业经验")}else t.showFaileAction("请选择职业");else t.showFaileAction("请输入联系电话");else t.showFaileAction("请输入联系邮箱");else t.showFaileAction("请完善通讯地址");else t.showFaileAction("请选择最高学历");else t.showFaileAction("请选择民族");else t.showFaileAction("请选择性别");else t.showFaileAction("请输入正确的身份证号码");else t.showFaileAction("请输入身份证号码");else t.showFaileAction("请输入姓名")},upServer:function(){var e=this,i={userOpenid:wx.getStorageSync("openId"),name:this.data.name,type:this.data.type,logoUrl:this.data.logoUrl,province:this.data.province,city:this.data.city,address:this.data.address,volunteerGender:this.data.volunteerGender,volunteerIdcard:this.data.volunteerIdcard,volunteerEducation:this.data.volunteerEducation,volunteerTel:this.data.volunteerTel,volunteerEmail:this.data.volunteerEmail,volunteerNation:this.data.volunteerNation,volunteerVocation:this.data.volunteerVocation,volunteerServiceExperience:this.data.volunteerServiceExperience,volunteerServiceArea:this.data.volunteerServiceArea,tennisExperience:this.data.tennisExperience,describeInfo:this.data.describeInfo};"edit"==this.data.from&&(console.log("编辑---\x3e",this.data.id),i.id=this.data.id),a.post(getApp().globalData.url+"tp-base/api/mini-promoter-info/add",i,(function(a){console.log("westson---\x3e提交申请成为志愿者接口调用",a.data),200==a.data.code?("edit"==e.data.from?t.showSucAction("提交成功"):t.showSucAction("申请成功"),setTimeout((function(){var e=getCurrentPages();e[e.length-2].getPageData(),wx.navigateBack()}),500)):t.showFaileAction(a.data.msg)}))},getSelfData:function(){var e=this,i=wx.getStorageSync("openId");a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+i+"/志愿者",{},(function(a){if(console.log("自己的数据==》",a),200==a.data.code){var i=a.data.data;if(i.id){var n="";if(i.volunteerIdcard){var o=i.volunteerIdcard.substring(6,10);n=(new Date).getFullYear()-parseInt(o)}var r=i.volunteerServiceExperience;r&&e.data.expList.forEach((function(e){r.includes(e.title)&&(e.isSel=!0)}));var s=i.volunteerServiceArea;s&&e.data.areaList.forEach((function(e){s.includes(e.title)&&(e.isSel=!0)}));var l=i.tennisExperience;l&&e.data.serverList.forEach((function(e){l.includes(e.title)&&(e.isSel=!0)})),e.setData({id:i.id,logoUrl:i.logoUrl,name:i.name,province:i.province,city:i.city,address:i.address,volunteerGender:i.volunteerGender,volunteerIdcard:i.volunteerIdcard,ageGroup:n,volunteerEducation:i.volunteerEducation,volunteerTel:i.volunteerTel,volunteerEmail:i.volunteerEmail,volunteerNation:i.volunteerNation,volunteerVocation:i.volunteerVocation,volunteerServiceExperience:i.volunteerServiceExperience,volunteerServiceArea:i.volunteerServiceArea,tennisExperience:i.tennisExperience,describeInfo:i.describeInfo,descLength:i.describeInfo.length,expList:e.data.expList,areaList:e.data.areaList,serverList:e.data.serverList})}}else t.showFaileAction(a.data.msg)}))},onLoad:function(e){var t=e.from;"edit"==t&&(this.setData({from:t}),this.getSelfData())},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js'});require("cta/pages/tgBecomeVolunteers/tgBecomeVolunteers.js");$gwx8_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_17 || [];
function gz$gwx8_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'推广合作单位'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([3,'topConBg'])
Z([[7],[3,'selfData']])
Z([[2,'!='],[[6],[[7],[3,'selfData']],[3,'approveStatus']],[1,'已通过']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_17=true;
var x=['./cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_17_1()
var cYF=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,cYF)
var oZF=_n('view')
_rz(z,oZF,'class',5,e,s,gg)
var l1F=_v()
_(oZF,l1F)
if(_oz(z,6,e,s,gg)){l1F.wxVkey=1
var a2F=_v()
_(l1F,a2F)
if(_oz(z,7,e,s,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
}
else{l1F.wxVkey=2
}
l1F.wxXCkey=1
_(r,oZF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'] = [$gwx8_XC_17, './cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'];else __wxAppCode__['cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml'] = $gwx8_XC_17( './cta/pages/tgCooperativeUnits/tgCooperativeUnits.wxml' );
	;__wxRoute = "cta/pages/tgCooperativeUnits/tgCooperativeUnits";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgCooperativeUnits/tgCooperativeUnits.js";define("cta/pages/tgCooperativeUnits/tgCooperativeUnits.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{isShowNavi:!1,currentCategory:"合作单位",current:1,hasMoreData:!0,list:[],selfData:"",searchStr:""},underDevelopAction:function(){t.showSucAction("功能开发中")},editBtnAction:function(){wx.navigateTo({url:"../../pages/tgBecomeUnits/tgBecomeUnits?from=edit"})},gotoDetail:function(t){var a=t.currentTarget.dataset.index,e=this.data.list[a];wx.navigateTo({url:"../../pages/unitDetail/unitDetail",success:function(t){t.eventChannel.emit("acceptDataFromTgCooperativeUnits",e)}})},tapItem:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.name,i=getCurrentPages(),o=i[i.length-2];o.setData({organizationId:a,organizationName:e,currentCategory:2,current:1,searchStr:"",isSelAllCity:!0,areaShow:"选择活动城市",province:"",city:""}),o.getActivityDataList(),wx.navigateBack()},uploadActivityAction:function(){if(this.data.selfData)if("已通过"==this.data.selfData.approveStatus){wx.navigateTo({url:"../../pages/submitActivityRecords/submitActivityRecords?unitId="+this.data.selfData.id+"&unitName="+this.data.selfData.name+"&userName="+this.data.selfData.userName})}else t.showFaileAction("已驳回"==this.data.selfData.approveStatus?"审核未通过":"审核中");else wx.navigateTo({url:"../../pages/tgBecomeUnits/tgBecomeUnits"})},categoryAction:function(t){var a=t.currentTarget.dataset.category;this.setData({currentCategory:a,current:1,searchStr:""}),this.getDataList()},onPageScroll:function(t){t.scrollTop>50?(this.setData({isShowNavi:!0}),wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(this.setData({isShowNavi:!1}),wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}))},searchAction:function(t){this.setData({searchStr:t.detail.value}),this.getDataList()},getDataList:function(){var e={current:this.data.current,keywords:this.data.searchStr},i=this;console.log("====>",e),a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/list?type="+i.data.currentCategory,e,(function(e){if(console.log("当前获取的数据==》",e),200==e.data.code){var o=e.data.data.records;1==i.data.current&&(i.data.list=[]);var n=i.data.list.concat(o);n.forEach((function(e,i){e.logoUrl=e.logoUrl.includes("http")?e.logoUrl:"",e.activityCountFormat=a.getMillion(e.activityCount),e.describeInfoFormat=t.getStrEllipsisLen(e.describeInfo,29),e.name.length>4&&(e.logoTxt=e.name.substring(0,4))})),i.setData({list:n}),e.data.data.current===e.data.data.pages?i.data.hasMoreData=!1:e.data.data.current<e.data.data.pages&&(i.data.hasMoreData=!0)}else t.showFaileAction(e.data.msg)}))},getSelfData:function(){var e=this,i=wx.getStorageSync("openId");a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+i+"/合作单位",{},(function(i){console.log("自己的数据==》",i),200==i.data.code?i.data.data.id&&(i.data.data.logoUrl=i.data.data.logoUrl.includes("http")?i.data.data.logoUrl:"",i.data.data.activityCountFormat=a.getMillion(i.data.data.activityCount),i.data.data.describeInfoFormat=t.getStrEllipsisLen(i.data.data.describeInfo,29),e.setData({selfData:i.data.data})):t.showFaileAction(i.data.msg)}))},loading:function(){wx.showLoading({title:"数据加载中"}),setTimeout((function(){wx.hideLoading()}),500)},getPageData:function(){this.loading(),this.getSelfData(),this.getDataList()},onLoad:function(t){this.setData({statusBarHeight:getApp().globalData.statusBarHeight}),this.getPageData()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgCooperativeUnits/tgCooperativeUnits.js'});require("cta/pages/tgCooperativeUnits/tgCooperativeUnits.js");$gwx8_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_18 || [];
function gz$gwx8_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'推广志愿者'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([3,'topConBg'])
Z([[7],[3,'selfData']])
Z([3,'topCon'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'selfData']],[3,'approveStatus']],[1,'已提交']],[[2,'=='],[[6],[[7],[3,'selfData']],[3,'approveStatus']],[1,'已驳回']]])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'selfData']],[3,'approveStatus']],[1,'已通过']],[[2,'=='],[[6],[[7],[3,'selfData']],[3,'approveStatus']],[1,'已驳回']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_18=true;
var x=['./cta/pages/tgVolunteers/tgVolunteers.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_18_1()
var e4F=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,e4F)
var b5F=_n('view')
_rz(z,b5F,'class',5,e,s,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,6,e,s,gg)){o6F.wxVkey=1
var x7F=_n('view')
_rz(z,x7F,'class',7,e,s,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,8,e,s,gg)){o8F.wxVkey=1
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,9,e,s,gg)){f9F.wxVkey=1
}
o8F.wxXCkey=1
f9F.wxXCkey=1
_(o6F,x7F)
}
else{o6F.wxVkey=2
}
o6F.wxXCkey=1
_(r,b5F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/tgVolunteers/tgVolunteers.wxml'] = [$gwx8_XC_18, './cta/pages/tgVolunteers/tgVolunteers.wxml'];else __wxAppCode__['cta/pages/tgVolunteers/tgVolunteers.wxml'] = $gwx8_XC_18( './cta/pages/tgVolunteers/tgVolunteers.wxml' );
	;__wxRoute = "cta/pages/tgVolunteers/tgVolunteers";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/tgVolunteers/tgVolunteers.js";define("cta/pages/tgVolunteers/tgVolunteers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util");Page({data:{isShowNavi:!1,current:1,hasMoreData:!0,list:[],selfData:""},underDevelopAction:function(){t.showSucAction("功能开发中")},gotoDetail:function(t){var a=t.currentTarget.dataset.index,e=this.data.list[a];wx.navigateTo({url:"../../pages/unitDetail/unitDetail",success:function(t){t.eventChannel.emit("acceptDataFromTgVolunteers",e)}})},editBtnAction:function(){wx.navigateTo({url:"../../pages/tgBecomeVolunteers/tgBecomeVolunteers?from=edit"})},becomeVolunteers:function(){wx.navigateTo({url:"../../pages/tgBecomeVolunteers/tgBecomeVolunteers"})},onPageScroll:function(t){t.scrollTop>50?(this.setData({isShowNavi:!0}),wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(this.setData({isShowNavi:!1}),wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}))},getDataList:function(){var e={current:this.data.current},o=this;a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/list?type=志愿者",e,(function(e){if(console.log("当前获取的数据==》",e),200==e.data.code){var i=e.data.data.records;1==o.data.current&&(o.data.list=[]);var n=o.data.list.concat(i);n.forEach((function(e,o){e.logoUrl=e.logoUrl.includes("http")?e.logoUrl:"",e.activityCountFormat=a.getMillion(e.activityCount),e.describeInfoFormat=t.getStrEllipsisLen(e.describeInfo,29)})),o.setData({list:n}),e.data.data.current===e.data.data.pages?o.data.hasMoreData=!1:e.data.data.current<e.data.data.pages&&(o.data.hasMoreData=!0)}else t.showFaileAction(e.data.msg)}))},getSelfData:function(){var e=this,o=wx.getStorageSync("openId");a.requestGet(getApp().globalData.url+"tp-base/api/mini-promoter-info/getByOpenId/"+o+"/志愿者",{},(function(o){console.log("自己的数据==》",o),200==o.data.code?o.data.data.id&&(o.data.data.logoUrl=o.data.data.logoUrl.includes("http")?o.data.data.logoUrl:"",o.data.data.activityCountFormat=a.getMillion(o.data.data.activityCount),o.data.data.describeInfoFormat=t.getStrEllipsisLen(o.data.data.describeInfo,29),e.setData({selfData:o.data.data})):t.showFaileAction(o.data.msg)}))},loading:function(){wx.showLoading({title:"数据加载中"}),setTimeout((function(){wx.hideLoading()}),500)},getPageData:function(){this.loading(),this.getSelfData(),this.getDataList()},onLoad:function(t){this.setData({statusBarHeight:getApp().globalData.statusBarHeight}),this.getPageData()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1,list:[]}),this.getDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){this.data.hasMoreData&&(this.data.current++,this.getDataList())}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/tgVolunteers/tgVolunteers.js'});require("cta/pages/tgVolunteers/tgVolunteers.js");$gwx8_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_19 || [];
function gz$gwx8_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-container'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'gotoLearn'])
Z([3,'match-list-top'])
Z([[6],[[7],[3,'item']],[3,'bannerUrl']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'favoritescount']],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'delFlag']])
Z([[6],[[7],[3,'item']],[3,'regStatus']])
Z([[6],[[7],[3,'item']],[3,'liveStatus']])
Z([[7],[3,'matchLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_19=true;
var x=['./cta/pages/train/train.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_19_1()
var hAG=_n('view')
_rz(z,hAG,'class',0,e,s,gg)
var cCG=_v()
_(hAG,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_mz(z,'view',['bindtap',3,'class',1,'data-bannerUrl',2,'data-fIndex',3,'data-follow',4,'data-id',5,'data-is-his',6],[],aFG,lEG,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,10,aFG,lEG,gg)){oJG.wxVkey=1
var xKG=_v()
_(oJG,xKG)
if(_oz(z,11,aFG,lEG,gg)){xKG.wxVkey=1
}
xKG.wxXCkey=1
}
oJG.wxXCkey=1
_(tGG,bIG)
return tGG
}
cCG.wxXCkey=2
_2z(z,1,oDG,e,s,gg,cCG,'item','index','index')
var oBG=_v()
_(hAG,oBG)
if(_oz(z,12,e,s,gg)){oBG.wxVkey=1
}
oBG.wxXCkey=1
_(r,hAG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/train/train.wxml'] = [$gwx8_XC_19, './cta/pages/train/train.wxml'];else __wxAppCode__['cta/pages/train/train.wxml'] = $gwx8_XC_19( './cta/pages/train/train.wxml' );
	;__wxRoute = "cta/pages/train/train";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/train/train.js";define("cta/pages/train/train.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/util"),a=getApp();Page({data:{follow:0,keywords:"",list:[],current:1,hasMoreData:!0,isBack:!1,readyFlag:!1,matchLoading:!1,hotList:[{name:"热门1"},{name:"热门2"},{name:"热门1"},{name:"热门3"}]},zhibo:function(t){this.setData({isBack:!0});var a=t.currentTarget.dataset.tournamentid;wx.navigateTo({url:"/pages/zhibo/zhibo?tournamentId="+a})},showRace:function(t){var a=t.currentTarget.dataset.id,e=t.currentTarget.dataset.follow,o=(t.currentTarget.dataset.bannerurl,t.currentTarget.dataset.isHis),n=t.currentTarget.dataset.findex;"1"==o?wx.navigateTo({url:"../notice/notice?id="+a+"&follow="+e+"&isHis=Y&findex="+n}):wx.navigateTo({url:"../notice/notice?id="+a+"&follow="+e+"&findex="+n}),this.setData({findex:n,isBack:!0})},bindinput:function(t){console.log("输入框搜索",t.detail.value),this.setData({keywords:t.detail.value,current:1,list:[],isBack:!1}),this.getList(1)},hotTagsSearch:function(t){console.log("热门点击查询",t.currentTarget.dataset.hotTag),this.setData({keywords:t.currentTarget.dataset.hotTag,current:1,list:[],isBack:!1}),this.getList(1)},onLoad:function(t){},onReady:function(){},showPopup:function(){},onHide:function(){},onShow:function(e){var o=this;t.requestGet(a.globalData.url+"tp-base/api/livetagHot/getTop?rand="+Math.random(),{},(function(t){o.setData({hotList:t.data.data})})),console.log("重新从第一页开始加载列表"),o.setData({current:1,keywords:"",isBack:!1}),o.getList(1)},getList:function(e,o){var n,r=this,i=wx.getStorageSync("openId");null==o&&(o=r.data.current),this.setData({openId:i}),n={openId:a.globalData.openId,current:o,keywords:r.data.keywords,isDev:a.globalData.isDev},this.setData({matchLoading:!0}),t.requestGet(a.globalData.url+"tp-base/api/traincourse/list",n,(function(a){400==a.data.code||function(a,e,o){console.log("pageUtil");var n=a.data.list,r=1,i=!0;1===a.data.current&&(n=[]);var s=e;if("{}"!=JSON.stringify(o.data.data)&&(o.data.data.current===o.data.data.pages?(i=!1,r=o.data.data.current):o.data.data.current<o.data.data.pages&&(i=!0,r=o.data.data.current+1)),"[]"!=JSON.stringify(s))for(var c=0;c<s.length;c++){s[c].name=t.replaceSpecialChar(s[c].name);for(var l=0;l<n.length;l++)if(s[c].id===n[l].id){n.splice(l,1);break}}n=n.concat(s),a.data.hasMoreData=i,a.setData({current:r,currents:o.data.data.current,list:n})}(r,a.data.data.records,a),r.setData({matchLoading:!1})}))},onPullDownRefresh:function(){this.setData({current:1,list:[],isBack:!1}),this.getList(1),wx.stopPullDownRefresh()},onPageScroll:function(t){t.scrollTop>100?this.setData({floorstatus:!0}):this.setData({floorstatus:!1})},goTop:function(t){wx.pageScrollTo?wx.pageScrollTo({scrollTop:0}):wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"})},gotoSingUp:function(t){wx.navigateTo({url:"../coursesignup/coursesignup?id="+t.currentTarget.dataset.id})},gotoLearn:function(e){t.requestGet(a.globalData.url+"tp-base/api/member/getProfile",{partnerId:"CPT"},(function(t){if(400==t.data.code)wx.showModal({title:"提示",content:"无法获取会员状态，请稍后再试。"});else if(200==t.data.code&&null!=t.data.memberProfilePartner){var a=t.data.memberProfilePartner;"Y"==a.verifyStatus?wx.navigateTo({url:"../learn/learn?id="+e.currentTarget.dataset.id}):"N"==a.verifyStatus?wx.showModal({content:"会员信息审核失败"}):wx.showModal({content:"会员信息审核中，请您耐心等待"})}else wx.showModal({content:"您还未注册会员，是否跳转到注册页面？",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(t){t.confirm&&wx.navigateTo({url:"../agreement/agreement?partnerId=CPT&type=register"})}})}))},onReachBottom:function(){this.data.hasMoreData&&(console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.getList(1),console.log("onReachBottom hasMoreData ="+this.data.hasMoreData))},onShareAppMessage:function(){return{title:"板式网球培训"}},onShareTimeline:function(){return{title:"板式网球培训"}}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/train/train.js'});require("cta/pages/train/train.js");$gwx8_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_20 || [];
function gz$gwx8_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'/image/fdImg/img_left_b.png'],[1,'/image/fdImg/img_left_w.png']])
Z([3,'#fff'])
Z([3,'单位详情'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#fff']])
Z([[7],[3,'isShowNavi']])
Z([3,'topConBg'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'from']],[1,'units']],[[6],[[7],[3,'unitDict']],[3,'corporationNameFormat']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'from']],[1,'units']],[[6],[[7],[3,'unitDict']],[3,'directorName']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_20=true;
var x=['./cta/pages/unitDetail/unitDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_20_1()
var fMG=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,fMG)
var cNG=_n('view')
_rz(z,cNG,'class',5,e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,6,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(cNG,oPG)
if(_oz(z,7,e,s,gg)){oPG.wxVkey=1
}
hOG.wxXCkey=1
oPG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/unitDetail/unitDetail.wxml'] = [$gwx8_XC_20, './cta/pages/unitDetail/unitDetail.wxml'];else __wxAppCode__['cta/pages/unitDetail/unitDetail.wxml'] = $gwx8_XC_20( './cta/pages/unitDetail/unitDetail.wxml' );
	;__wxRoute = "cta/pages/unitDetail/unitDetail";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/unitDetail/unitDetail.js";define("cta/pages/unitDetail/unitDetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/fdUtil"),a=require("../../../utils/util"),i=getApp();Page({data:{isShowNavi:!1,unitDict:"",current:1,hasMoreData:!0,activityList:[]},naviToActivityAction:function(t){var a=t.currentTarget.dataset.id,i=t.currentTarget.dataset.index;this.data.activityList[i].visits=this.data.activityList[i].visits+1,this.data.activityList[i].visitsFormat=this.data.activityList[i].visitsFormat+1;var o=this;setTimeout((function(){o.setData({activityList:o.data.activityList})}),2e3),wx.navigateTo({url:"../../pages/mTActivityDetail/mTActivityDetail?id="+a})},onPageScroll:function(t){t.scrollTop>50?(this.setData({isShowNavi:!0}),wx.setNavigationBarColor({backgroundColor:"#ffffff",frontColor:"#000000"})):(this.setData({isShowNavi:!1}),wx.setNavigationBarColor({backgroundColor:"#000000",frontColor:"#ffffff"}))},getActivityDataList:function(){var o={current:this.data.current,activityType:"五进活动,创新活动",organizationId:this.data.unitDict.id};"volunteers"==this.data.from?o.volunteer=!0:o.volunteer=!1;var e=this;console.log("=参数===>",o),a.requestGet(i.globalData.url+"tp-base/api/mini-activity-info/list",o,(function(i){if(console.log("当前获取的活动数据==》",i),200==i.data.code){var o=i.data.data.records;1==e.data.current&&(e.data.activityList=[]);var s=e.data.activityList.concat(o);s.forEach((function(t){t.visitsFormat=a.getMillion(t.visits)})),e.setData({activityList:s}),i.data.data.current===i.data.data.pages?e.data.hasMoreData=!1:i.data.data.current<i.data.data.pages&&(e.data.hasMoreData=!0)}else t.showFaileAction(i.data.msg)}))},onLoad:function(t){this.setData({statusBarHeight:getApp().globalData.statusBarHeight});var a=this.getOpenerEventChannel(),i=this;a.on("acceptDataFromTgCooperativeUnits",(function(t){var a=t,o=a.corporationName;o.length>0&&(a.corporationNameFormat=o.substring(0,1)+"**");var e=a.directorTel;e.length>0&&(a.directorTelFormat=e.substring(0,4)+"***"+e.substring(7,11)),a.logoTxt=a.name.substring(0,4),i.setData({unitDict:t,from:"units"}),i.getActivityDataList()})),a.on("acceptDataFromTgVolunteers",(function(t){var a=t;a.logoTxt=a.name.substring(0,4),i.setData({unitDict:t,from:"volunteers"}),i.getActivityDataList()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1}),this.getActivityDataList(),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getActivityDataList())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/unitDetail/unitDetail.js'});require("cta/pages/unitDetail/unitDetail.js");$gwx8_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_21 || [];
function gz$gwx8_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-container'])
Z([3,'match-list-top'])
Z([[6],[[7],[3,'item']],[3,'regStatus']])
Z([[6],[[7],[3,'item']],[3,'liveStatus']])
Z([[2,'=='],[[7],[3,'onlineFlag']],[1,'Y']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'onlineFlag']],[1,'N']],[[7],[3,'url']]])
Z([[7],[3,'matchLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_21=true;
var x=['./cta/pages/coursesignup/coursesignup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_21_1()
var oRG=_n('view')
_rz(z,oRG,'class',0,e,s,gg)
var aTG=_n('view')
_rz(z,aTG,'class',1,e,s,gg)
var tUG=_v()
_(aTG,tUG)
if(_oz(z,2,e,s,gg)){tUG.wxVkey=1
var eVG=_v()
_(tUG,eVG)
if(_oz(z,3,e,s,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
}
var bWG=_n('view')
var oXG=_v()
_(bWG,oXG)
if(_oz(z,4,e,s,gg)){oXG.wxVkey=1
}
var xYG=_v()
_(bWG,xYG)
if(_oz(z,5,e,s,gg)){xYG.wxVkey=1
}
oXG.wxXCkey=1
xYG.wxXCkey=1
_(aTG,bWG)
tUG.wxXCkey=1
_(oRG,aTG)
var lSG=_v()
_(oRG,lSG)
if(_oz(z,6,e,s,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
_(r,oRG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/coursesignup/coursesignup.wxml'] = [$gwx8_XC_21, './cta/pages/coursesignup/coursesignup.wxml'];else __wxAppCode__['cta/pages/coursesignup/coursesignup.wxml'] = $gwx8_XC_21( './cta/pages/coursesignup/coursesignup.wxml' );
	;__wxRoute = "cta/pages/coursesignup/coursesignup";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/coursesignup/coursesignup.js";define("cta/pages/coursesignup/coursesignup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../utils/util"),t=getApp();Page({data:{title:"",profilePartnerId:null,courseId:null,currentTime:null,duration:null,relationId:null,seekValue:null,statusName:null,courseName:"",courseTeacher:"",courseDuration:"",courseUrl:"",courseCoverUrl:"",courseCost:""},hotTagsSearch:function(a){},onLoad:function(a){console.log("课程id是"+a.id),a.id&&this.setData({courseId:a.id,onlineFlag:a.onlineFlag,profilePartnerId:a.profilePartnerId}),this.getCourseDetail()},signUpCourse:function(e){if("N"!=this.data.onlineFlag){var o={courseId:this.data.courseId,openId:wx.getStorageSync("openId")};a.post(t.globalData.url+"tp-base/api/traincoursesignup/save",o,(function(a){200==a.data.code?wx.showModal({content:"报名成功，返回课程列表",confirmText:"确定",cancelText:"取消",confirmColor:"#2ab08b",success:function(a){if(a.confirm){var t=getCurrentPages();t[t.length-2].getTrainList(1),wx.navigateBack({delta:1})}}}):wx.showModal({content:a.data.msg})}),(function(a){console.error("加载失败"+a.errMsg)}),"正在加载...",!1)}else{var n="/pages/sign/sign?tournamentId="+this.data.trainId;wx.navigateTo({url:n})}},getCourseDetail:function(e){var o=this;a.requestGet(t.globalData.url+"tp-base/api/traincourse/detail",{openId:wx.getStorageSync("openId"),id:this.data.courseId},(function(a){a.data.data.classId;o.setData({courseName:a.data.data.name,courseTeacher:a.data.data.teacher,courseDuration:a.data.data.duration,courseUrl:a.data.data.url,courseRemark:a.data.data.remark,courseCoverUrl:a.data.data.coverUrl,courseCost:a.data.data.cost,trainId:a.data.data.trainId,url:a.data.data.url})}))},onReady:function(){},viewDoc:function(){var t=this.data.url,e=this.data.trainId;a.gotoLink(t,"PDF","通知",e)},showPopup:function(){},onHide:function(){},onShow:function(a){},onReachBottom:function(){},onShareAppMessage:function(){},onShareTimeline:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/coursesignup/coursesignup.js'});require("cta/pages/coursesignup/coursesignup.js");$gwx8_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_22 || [];
function gz$gwx8_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBtrue']])
Z([[2,'==='],[[7],[3,'showBtrue']],[1,false]])
Z([[2,'!'],[[2,'=='],[[7],[3,'type']],[1,'select']]])
Z([3,'box'])
Z([3,'border-radius:20px 20px 0 0;margin-top:30rpx;'])
Z([[2,'=='],[[7],[3,'currentItemId']],[1,'-1']])
Z(z[5])
Z(z[5])
Z([3,'display:flex;'])
Z([[2,'!='],[[7],[3,'currentItemId']],[1,'-1']])
Z([3,'margin-left:30rpx;'])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[9])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'memberInfo']],[3,'ctrSingles']],[1,0]],[[2,'>'],[[6],[[7],[3,'memberInfo']],[3,'ctrDoubles']],[1,0]]])
Z([[2,'!='],[[6],[[7],[3,'memberInfo']],[3,'levelIndex']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_22=true;
var x=['./cta/pages/ctjMemberInfo/ctjMemberInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_22_1()
var f1G=_v()
_(r,f1G)
if(_oz(z,0,e,s,gg)){f1G.wxVkey=1
}
var c2G=_v()
_(r,c2G)
if(_oz(z,1,e,s,gg)){c2G.wxVkey=1
var h3G=_n('view')
var o4G=_v()
_(h3G,o4G)
if(_oz(z,2,e,s,gg)){o4G.wxVkey=1
}
var t9G=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var e0G=_v()
_(t9G,e0G)
if(_oz(z,5,e,s,gg)){e0G.wxVkey=1
}
var bAH=_v()
_(t9G,bAH)
if(_oz(z,6,e,s,gg)){bAH.wxVkey=1
}
var oBH=_v()
_(t9G,oBH)
if(_oz(z,7,e,s,gg)){oBH.wxVkey=1
}
var xCH=_n('view')
_rz(z,xCH,'style',8,e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,9,e,s,gg)){oDH.wxVkey=1
}
var fEH=_n('view')
_rz(z,fEH,'style',10,e,s,gg)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,11,e,s,gg)){cFH.wxVkey=1
}
var hGH=_v()
_(fEH,hGH)
if(_oz(z,12,e,s,gg)){hGH.wxVkey=1
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,13,e,s,gg)){oHH.wxVkey=1
}
var cIH=_v()
_(fEH,cIH)
if(_oz(z,14,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(fEH,oJH)
if(_oz(z,15,e,s,gg)){oJH.wxVkey=1
}
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
cIH.wxXCkey=1
oJH.wxXCkey=1
_(xCH,fEH)
oDH.wxXCkey=1
_(t9G,xCH)
e0G.wxXCkey=1
bAH.wxXCkey=1
oBH.wxXCkey=1
_(h3G,t9G)
var c5G=_v()
_(h3G,c5G)
if(_oz(z,16,e,s,gg)){c5G.wxVkey=1
}
var o6G=_v()
_(h3G,o6G)
if(_oz(z,17,e,s,gg)){o6G.wxVkey=1
}
var l7G=_v()
_(h3G,l7G)
if(_oz(z,18,e,s,gg)){l7G.wxVkey=1
var lKH=_v()
_(l7G,lKH)
if(_oz(z,19,e,s,gg)){lKH.wxVkey=1
}
lKH.wxXCkey=1
}
var a8G=_v()
_(h3G,a8G)
if(_oz(z,20,e,s,gg)){a8G.wxVkey=1
}
o4G.wxXCkey=1
c5G.wxXCkey=1
o6G.wxXCkey=1
l7G.wxXCkey=1
a8G.wxXCkey=1
_(c2G,h3G)
}
f1G.wxXCkey=1
c2G.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/ctjMemberInfo/ctjMemberInfo.wxml'] = [$gwx8_XC_22, './cta/pages/ctjMemberInfo/ctjMemberInfo.wxml'];else __wxAppCode__['cta/pages/ctjMemberInfo/ctjMemberInfo.wxml'] = $gwx8_XC_22( './cta/pages/ctjMemberInfo/ctjMemberInfo.wxml' );
	;__wxRoute = "cta/pages/ctjMemberInfo/ctjMemberInfo";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/ctjMemberInfo/ctjMemberInfo.js";define("cta/pages/ctjMemberInfo/ctjMemberInfo.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=getApp(),a=(require("../../../utils/util3"),require("../../../utils/util")),i=require("../../../utils/fdUtil"),n=function(e,t){if(0==t){return!1!==/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e)}if(1==t)return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14);if(2==t)return e.length<18?"":parseInt(e.substr(16,1))%2==1?"M":"F";if(3==t){var a=new Date,i=a.getFullYear(),n=a.getFullYear()-e.substring(6,10)-1;return e.substring(6,10)<i&&n++,n}},o=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)};Page({data:{name:"",region:["省"," 市"," 区"],address:"",contacts:"",phone:"",getCaptchaTitle:"获取验证码",sendFlag:!0,currentTime:60,currentItemId:-1,currentStep:1,appendFlag:!1,graduateFlag:!1,step2Disable:!0,emba_index:0,embaList:[],username:"",subCategoryArr:["本人","父亲","母亲","爷爷","奶奶","姥爷","姥姥","其它"],subCategoryIndex:0,memberInfo:{levelIndex:0},showBtrue:!1,sexArr:["保密","男","女"],levelArr:["请选择","1.0","1.5","2.0","2.5","3.0","3.5","4.0","4.5","5.0","5.5","6.0","7.0"],option2:["","2.0级别及以下","2.5级别","3.0级别","3.5级别","4.0级别及以上"],index2:0,bean:{subCategory:"点击选择与选手关系"}},jumpCharViewBtnAction:function(e){var t=e.currentTarget.dataset.type,a=e.currentTarget.dataset.playerid,i=e.currentTarget.dataset.playerName,n=e.currentTarget.dataset.issingle;if(1==t){console.log("playerName=",i);var o=e.currentTarget.dataset.itemtype;wx.navigateTo({url:"/statistics/pages/chartView/chartView?type="+t+"&itemType="+o+"&playerId="+a+"&playerName="+i})}else wx.navigateTo({url:"/statistics/pages/chartView/chartView?type="+t+"&playerId="+a+"&playerName="+i+"&isSingle="+n})},onLoad:function(e){var i=this,n=e.clubName,o=e.index,r=e.type,s=wx.getStorageSync("openId");i.setData({partnerId:"CTJ",clubName:n,index:o,type:r}),a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/findByVendorIdAndOpenId",{vendorId:"CTJ",wxOpenid:s},(function(e){console.log(e.data.data);var t=e.data.data,a=i.data.memberInfo,n=-1,o=[];if(null!=t&&t.length>0){if(console.log(t),t.forEach((function(e){if(e.idNumber){var t="";if(e.idNumber.length>5)if(t=e.idNumber.substring(0,4),e.idNumber.length<8)for(var a=4;a<e.idNumber.length;a++)t+="*";else{for(a=4;a<e.idNumber.length-2;a++)t+="*";t+=e.idNumber.substring(e.idNumber.length-2)}else for(a=0;a<e.idNumber.length;a++)t+="*";console.log("dispIdNumber",t),e.idNumber=t}e.photoUrl||("女"==e.sex?e.photoUrl="http://ctj.imcta.cn/uploads/default_woman.png":e.photoUrl="http://ctj.imcta.cn/uploads/default_man.png"),e.ctrSinglesReliability&&(e.ctrSinglesReliability=(100*e.ctrSinglesReliability).toFixed(0)+"%"),e.ctrDoublesReliability&&(e.ctrDoublesReliability=(100*e.ctrDoublesReliability).toFixed(0)+"%")})),(a=t[0])&&a.birthday){var s=a.birthday.split("-")[0],l=(new Date).getFullYear()-s,d="";d=l<=10?"U10":l<=12?"U12":l<=14?"U14":l<=16?"U16":l<=18?"U18":"超龄",a.itemType=d}n=0,o[0]=a.province,o[1]=a.city,o[2]=a.district}else"select"==r&&wx.showModal({title:"提示",content:"您还未注册运动员，点击确认跳转到注册页面。",showCancel:!1,success:function(e){wx.redirectTo({url:"/MyMatch/pages/agreement/agreement?partnerId=CTJ&type=register"})}});i.setData({lstMemberInfo:t,memberInfo:a,currentItemId:n,graduateFlag:!!a.diplomaUrl,region:o})})),a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/getCustomMemberRule?partnerId=CTJ",{},(function(e){var t=e.data.data;i.setData({rulebean:t})})),console.info(33333)},select:function(e){var t=e.currentTarget.dataset.item,a=getCurrentPages();a[a.length-2].setData({mydata:JSON.stringify(t),index1:this.data.index}),wx.navigateBack({delta:1})},gotoCtrSupport:function(e){console.log("gotoCtrSupport");var t=e.currentTarget.dataset.type;if("2"==t)wx.openCustomerServiceChat?wx.openCustomerServiceChat({extInfo:{url:"https://work.weixin.qq.com/kfid/kfc31efc7be57e572de"},corpId:"ww4bc840813b321e15",success:function(e){}}):wx.showModal({title:"提示",content:"当前微信版本过低，请升级到最新微信版本后重试。或者联系业务客服"});else{var i="";i="#小程序://腾讯兔小巢/rbV4gT3C4imxPUm",a.gotoLink(i,"WXAPP","CTR HELP","CTR HELP")}},itemTap:function(e){var t=e.currentTarget.dataset.index,a=this.data.memberInfo,i=[];if(this.data.currentItemId!=t){var n=this.data.lstMemberInfo;if(-1==t)a={levelIndex:0};else{if((a=n[t])&&a.birthday){var o=a.birthday.split("-")[0],r=(new Date).getFullYear()-o,s="";s=r<=10?"U10":r<=12?"U12":r<=14?"U14":r<=16?"U16":r<=18?"U18":"超龄",a.itemType=s}i[0]=a.province,i[1]=a.city,i[2]=a.district}this.setData({currentItemId:t,memberInfo:a,region:i})}},bindsubcategoryChange:function(e){this.setData({subCategoryIndex:e.detail.value});var t=this.data.bean,a=this.data.subCategoryArr[this.data.subCategoryIndex];t.subCategory=a,this.setData({bean:t})},bindRegionChange:function(e){this.setData({region:e.detail.value})},address:function(e){var t=e.detail.value;this.setData({address:t})},contacts:function(e){var t=e.detail.value;this.setData({contacts:t})},phone:function(e){var t=e.detail.value;this.setData({phone:t})},username:function(e){var t=e.detail.value;this.setData({username:t})},password:function(e){var t=e.detail.value;this.setData({password:t})},getPhoneNumber:function(e){var i=this,n=wx.getSystemInfoSync().SDKVersion;a.compareVersion(n,"2.19.2")>=0?a.requestGet(t.globalData.url+"tp-base/api/getPhoneNumber",{code:e.detail.code},(function(e){console.log(e);var t=i.data.memberInfo,a=e.data.phone_info;a&&a.phoneNumber&&(t.mobile=a.phoneNumber,i.setData({memberInfo:t}))})):(wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),console.log(e.detail.code))},unbindCTJ:function(){var e=this.data.memberInfo,n=wx.getStorageSync("openId");wx.showModal({title:"",content:"是否解除CTJ运动员关联关系",complete:function(o){o.confirm&&a.post(t.globalData.url+"ywh-admin/api/customermemberinfo/remove?ids="+e.id,{openid:n},(function(e){console.log("解绑---》",e),200==e.data.code?(i.showSucAction("解除成功"),setTimeout((function(){wx.navigateBack()}),1e3)):i.showFaileAction(e.data.msg)}))}})},bindCtjPlayer:function(){var e=this.data.memberInfo;if(o(e.name,"请填写姓名")&&o(e.idNumber,"请填写身份证号")){var i=wx.getStorageSync("openId"),n=wx.getStorageSync("unionid");e.wxOpenid=i,e.wxUnionid=n,e.vendorId=this.data.partnerId,e.relationType="父亲",a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/bindCtjUser",{openid:i,playerName:e.name,idNumber:e.idNumber,relationType:e.relationType},(function(e){console.log(e),400==e.data.code?wx.showModal({title:"绑定失败。原因："+e.data.msg,content:"",showCancel:!1,complete:function(e){e.confirm}}):200==e.data.code&&wx.showModal({title:"绑定成功！",content:"",showCancel:!1,complete:function(e){e.confirm&&wx.navigateBack()}})}))}},inputValue:function(e){console.log(e);var t=e.currentTarget.id,a=e.detail.value,i=this.data.memberInfo;if("fieldName"===t)i.name=a;else if("fieldIdcard"===t){if(i.idNumber=a,n(a,0)){var o=n(a,1),r=n(a,2),s=n(a,3);i.birthday=o,i.sex=r,i.old=s}}else"fieldSex"===t?i.sex=a:"fieldBirthday"===t?i.birthday=a:"fieldMobile"===t?i.mobile=a:"fieldCaptcha"===t?i.captcha=a:"fieldWxAccount"===t?i.wxAccount=a:"fieldEmail"===t?i.email=a:"fieldHand"===t?i.hand=a:"fieldRegion"===t?(i.province=a[0],i.city=a[1],i.district=a[2],this.setData({region:e.detail.value})):"fieldUnit"===t?i.unit=a:"fieldLevel"===t?(i.levelIndex=a,i.level=this.data.levelArr[a]):"fieldAddress"===t?i.address=a:"fieldParentName"===t?i.parentName=a:"fieldParentMobile"===t?i.parentMobile=a:"fieldCoachName"===t?i.coachName=a:"fieldCoachMobile"===t?i.coachMobile=a:"photoUrl"===t?this.uploader("photoUrl"):"idcardFrontpicUrl"===t?this.uploader("idcardFrontpicUrl"):"idcardBackpicUrl"===t?this.uploader("idcardBackpicUrl"):"fieldGraduateSchool"===t?i.graduateSchool=a:"fieldExaminationResult"===t?i.examinationResult=a:"fieldGraduateDate"===t?i.graduateDate=a:"fieldEmbaRegtime"===t?i.embaRegtime=a:"diplomaUrl"===t?this.uploader("diplomaUrl"):"admissionLetterUrl"===t?this.uploader("admissionLetterUrl"):"invoiceUrl"===t?this.uploader("invoiceUrl"):"fieldAge"==t?i.age=a:"fieldclothSize"==t?i.clothSize=a:"fieldclubName"==t?i.clubName=a:"fieldtennisLevel"==t&&(i.tennisLevel=a,i.tennisLevelStr=this.data.option2[a],console.info(i),this.setData({memberInfo:i,index2:a}));var l=!0;"EMBA"==this.data.partnerId&&i.name&&i.idNumber&&i.mobile&&/^1[3456789]\d{9}$/.test(i.mobile)&&(l=!1),this.setData({memberInfo:i,step2Disable:l})},tennisLevelcancel2:function(e){var t=this.data.memberInfo;t.tennisLevel="",t.tennisLevelStr="",this.setData({memberInfo:t})},bindShowTourList:function(e){var t=this.data.lstMemberInfo[this.data.currentItemId].ctjPlayerId,a=this.data.lstMemberInfo[this.data.currentItemId].itemType;wx.navigateTo({url:"/cta/pages/ctjTourList/ctjTourList?playerId="+t+"&itemType="+a})},contact:function(e){e.currentTarget.dataset.type;if(wx.openCustomerServiceChat){wx.openCustomerServiceChat({extInfo:{url:"https://work.weixin.qq.com/kfid/kfc31efc7be57e572de"},corpId:"ww4bc840813b321e15",success:function(e){}})}else wx.showModal({title:"提示",content:"当前微信版本过低，请升级到最新微信版本后重试。或者联系业务客服"})},bindPickerChangeEmba:function(e){var t=e.detail.value,a=this.data.memberInfo,i=this.data.embaList;a.graduateSchool=i[t].dictValue,this.setData({emba_index:t,memberInfo:a})},gotoStep2:function(){var e=this,i=this.data.memberInfo,n=!1;i.vendorId=this.data.partnerId,a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/getOne",i,(function(t){if(console.log("gotoStep2",t),"200"==t.data.code){t.data.data.id&&(console.log("已经注册，更新openid"),i=t.data.data,n=!0);var a=wx.getStorageSync("openId"),o=wx.getStorageSync("unionid");i.wxOpenid=a,i.wxUnionid=o,e.setData({memberInfo:i,currentStep:2,appendFlag:n})}else wx.showToast({title:"查询失败："+t.data.msg,icon:"none",duration:1500})}))},getCaptcha:function(){var e=this,i=e.data.memberInfo,n=i.mobile;return""==n?(wx.showToast({title:"请填写手机号",icon:"none",duration:1500}),!1):/^1[3456789]\d{9}$/.test(n)?void a.requestGet(t.globalData.url+"tp-base/api/customermemberinfo/sendValidate?phone="+n,{},(function(t){console.log(t),"200"==t.data.code?(i.smsId=t.data.data.id,e.setData({memberInfo:i,sendFlag:!1}),e.timer()):wx.showToast({title:"获取验证码失败："+t.data.msg,icon:"none",duration:1500})})):(wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1)},timer:function(){var e,t=this,a=t.data.currentTime;t.setData({time:a+"秒",disabled:!0}),e=setInterval((function(){t.setData({time:a-1+" 秒"}),--a<=0&&(clearInterval(e),t.setData({getCaptchaTitle:"重新获取",currentTime:60,sendFlag:!0}))}),1e3)},uploader:function(a){var i=this,n=this.data.memberInfo;wx.chooseImage({count:1,sizeType:["original"],sourceType:["album","camera"],success:function(o){wx.showToast({title:"正在上传...",icon:"loading",mask:!0,duration:500});for(var r=0;r<o.tempFiles.length;r++)if(o.tempFiles[r].size>25e6)return wx.showModal({content:"图片太大，不允许上传",showCancel:!1,success:function(e){e.confirm}}),!1;wx.uploadFile({url:t.globalData.url+"blade-resource/oss/endpoint/check-put-file",filePath:o.tempFilePaths[0],name:"file",header:e({"Content-Type":"multipart/form-data"},"Content-Type","application/json"),success:function(e){400===(e=JSON.parse(e.data)).code?wx.showToast({title:e.msg,icon:"none",duration:2e3}):("photoUrl"==a?n.photoUrl=e.data.link:"picIdcardFrontUrl"==a?n.picIdcardFrontUrl=e.data.link:(n[a]=e.data.link,console.log("memberInfo[picId] = ",n[a])),i.setData({memberInfo:n,graduateFlag:!!n.diplomaUrl}))}})}})},onShow:function(){var e=this;wx.getSetting({success:function(t){t.authSetting["scope.userInfo"]?e.setData({showBtrue:!1}):e.setData({showBtrue:!0})}})},zaiyici:function(){this.onShow()}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/ctjMemberInfo/ctjMemberInfo.js'});require("cta/pages/ctjMemberInfo/ctjMemberInfo.js");$gwx8_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_23 || [];
function gz$gwx8_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search1'])
Z([3,'search'])
Z([3,'search_left'])
Z([3,'width:140rpx;'])
Z([3,'bindPickerChangeUType'])
Z([[7],[3,'uType_array']])
Z([3,'name'])
Z([[2,'=='],[[7],[3,'indexUType']],[[2,'-'],[1,1]]])
Z([3,'bindPickerChangeType'])
Z([[7],[3,'itemType_array']])
Z(z[6])
Z([[2,'=='],[[7],[3,'indexType']],[[2,'-'],[1,1]]])
Z([[2,'=='],[[7],[3,'rankType']],[1,'CTJ']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_23=true;
var x=['./cta/pages/ctjTourList/ctjTourList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_23_1()
var eNH=_n('view')
_rz(z,eNH,'class',0,e,s,gg)
var bOH=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oPH=_mz(z,'picker',['bindchange',4,'range',1,'rangeKey',2],[],e,s,gg)
var xQH=_v()
_(oPH,xQH)
if(_oz(z,7,e,s,gg)){xQH.wxVkey=1
}
xQH.wxXCkey=1
_(bOH,oPH)
_(eNH,bOH)
var oRH=_mz(z,'picker',['bindchange',8,'range',1,'rangeKey',2],[],e,s,gg)
var fSH=_v()
_(oRH,fSH)
if(_oz(z,11,e,s,gg)){fSH.wxVkey=1
}
fSH.wxXCkey=1
_(eNH,oRH)
_(r,eNH)
var tMH=_v()
_(r,tMH)
if(_oz(z,12,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/ctjTourList/ctjTourList.wxml'] = [$gwx8_XC_23, './cta/pages/ctjTourList/ctjTourList.wxml'];else __wxAppCode__['cta/pages/ctjTourList/ctjTourList.wxml'] = $gwx8_XC_23( './cta/pages/ctjTourList/ctjTourList.wxml' );
	;__wxRoute = "cta/pages/ctjTourList/ctjTourList";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/ctjTourList/ctjTourList.js";define("cta/pages/ctjTourList/ctjTourList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../utils/util"),r=getApp();Page({data:(e={timer:null,items:[{title:"暂无消息"}],notice:"",rankType:"CTJ",rankItem:"A-1600",arrayItemCtjIndex:-1,arrayItemCtj:["A-2000","A-1600","A-1500","A-1200","A-1000","A-900","B-800","B-600","B-500","C-400","C-200","C-100","G-1600","G-1200","G-800","G-400"],currentList:[],jfpm1:!1,jfpm2:!0,jfpm3:!0,hasMoreData:!1,message:[],rankOnly:"true"},a(e,"currentList",[]),a(e,"current",1),a(e,"flag",0),a(e,"text",""),a(e,"lastX",0),a(e,"lastY",0),a(e,"indexType",0),a(e,"itemType_array",[{id:1,value:"",name:"全部"},{id:1,value:"1",name:"男子组"},{id:2,value:"2",name:"女子组"}]),a(e,"indexUType",0),a(e,"uType_array",[{id:0,value:"U18",name:"U18"},{id:1,value:"U16",name:"U16"},{id:2,value:"U14",name:"U14"},{id:3,value:"U12",name:"U12"},{id:4,value:"U10",name:"U10"}]),a(e,"region",[]),a(e,"customItem","全部"),a(e,"year",""),a(e,"playerName",""),a(e,"playerAge",""),a(e,"tournamentName",""),a(e,"groupType",""),a(e,"level",""),a(e,"province",""),a(e,"city",""),a(e,"uType",""),a(e,"latestTime",""),a(e,"playerName",""),a(e,"idNumber",null),a(e,"screenHeight",0),a(e,"windowHeight",0),e),bindRankOnly:function(e){console.log(e),"true"==this.data.rankOnly?this.setData({rankOnly:"false"}):this.setData({rankOnly:"true"}),this.searchPage()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){null!=this.data.timer&&clearInterval(this.data.timer)},onPullDownRefresh:function(){console.log("下拉。。。"),this.setData({current:1,currentList:[]}),this.getList(),wx.stopPullDownRefresh()},onendscroll:function(e){this.data.hasMoreData&&this.getList()},onReachBottom:function(){this.data.hasMoreData&&this.getList()},onShareAppMessage:function(){},onLoad:function(e){var a=this,i=this,n=e.playerId,s=e.itemType,l=0;l="U18"==s?0:"U16"==s?1:"U14"==s?2:"U12"==s?3:"U10"==s?4:0,i.setData({playerId:n,itemType:s,uType:s,indexUType:l}),wx.getSystemInfo({success:function(e){i.setData({screenHeight:e.screenHeight,windowHeight:e.windowHeight+280})}});var u=r.globalData.url+"tp-base/api/ctauser/detail",d={id:this.data.playerId};t.requestGet(u,d,(function(e){i.setData({playerName:e.data.data.name,playerId:e.data.data.id}),a.searchPage()}))},searchPage:function(e){this.setData({current:1,currentList:[]}),this.getList()},getList:function(){var e=this,a=this.data.rankOnly,i={size:20,current:this.data.current,playerId:this.data.playerId};null!=this.data.uType&&""!=this.data.uType&&(i.itemType=this.data.uType),null!=this.data.groupType&&""!=this.data.groupType&&(i.itemGroup=this.data.groupType),null!=this.data.year&&""!=this.data.year&&(i.year=this.data.year);var n=r.globalData.url+"tp-base/api/ctarollingtournamentpoint/getJoinTournamentListNew?rank="+a+"&rand="+Math.random();t.requestGet(n,i,(function(a){!function(e,a,t){var r=e.data.currentList,i=1,n=!0;console.log("message",a),console.log("res",t),1===e.data.current&&(r=[]);var s=a;if("{}"!=JSON.stringify(t.data.data)&&(t.data.data.current===t.data.data.pages?(n=!1,i=t.data.data.current):t.data.data.current<t.data.data.pages&&(n=!0,i=t.data.data.current+1)),"[]"!=JSON.stringify(s))for(var l=0;l<s.length;l++)for(var u=0;u<r.length;u++)if(s[l].id===r[u].id){r.splice(u,1);break}r=r.concat(s),e.data.hasMoreData=n,e.setData({currents:t.data.data.current,hasMoreData:n,current:i,currentList:r})}(e,a.data.data.records,a)}))},bindPickerChangeType:function(e){var a=e.detail.value,t=this.data.itemType_array[a].value;this.setData({currentList:[],current:1,indexType:e.detail.value,groupType:t}),this.searchPage()},bindPickerChangeUType:function(e){var a=e.detail.value,t=this.data.uType_array[a].value;this.setData({currentList:[],current:1,indexUType:e.detail.value,uType:t}),this.searchPage()},bindRegionChange:function(e){console.log("picker发送选择改变，携带值为",e.detail.value);var a=e.detail.value[0],t=e.detail.value[1],r=t,i=a+""+t;try{i.length>9&&t.length>2&&(t=t.substring(0,2)+"..")}catch(e){t=r,console.log("provice city error")}this.setData({currentList:[],current:1,region:[a,t],province:a,city:r}),this.searchPage()},bindchange:function(e){this.setData({currentList:[],current:1,year:e.detail.value}),this.searchPage()},bindPickerChangeLevel:function(e){var a=e.detail.value;console.log(a),this.setData({arrayItemCtjIndex:e.detail.value,level:this.data.arrayItemCtj[a]})},reset:function(e){this.setData({current:1,currentList:[],arrayItemCtjIndex:-1,groupType:"1",indexType:0,indexUType:0,uType:"U18",region:[],province:"",city:"",year:"",playerName:"",playerAge:"",tournamentName:""})},getInputValue:function(e){var a=e.currentTarget.dataset.id;"playerName"==a&&this.setData({playerName:e.detail.value}),"playerAge"==a&&this.setData({playerAge:e.detail.value}),"tournamentName"==a&&this.setData({tournamentName:e.detail.value}),console.log(this.data.playerName+","+this.data.playerAge+","+this.data.tournamentName)},TimeID:-1,searchs:function(e){var a=this,t=e.currentTarget.dataset.id;console.log("id is "+t),"playerName"==t&&this.setData({playerName:e.detail.value}),"playerAge"==t&&this.setData({playerAge:e.detail.value}),clearTimeout(this.TimeID),this.TimeID=setTimeout((function(){a.searchPage()}),500)}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/ctjTourList/ctjTourList.js'});require("cta/pages/ctjTourList/ctjTourList.js");$gwx8_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_24 || [];
function gz$gwx8_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTJ']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'type']],[1,'1']]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']],[[2,'=='],[[7],[3,'type']],[1,'2']]])
Z(z[0])
Z([[2,'=='],[[7],[3,'partnerId']],[1,'CTAP']])
Z([[7],[3,'lstPlanData']])
Z(z[0])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[[6],[[7],[3,'applyVo']],[3,'stopCount']]],[[2,'&&'],[[2,'=='],[[7],[3,'index']],[1,8]],[[7],[3,'hasFinal']]]])
Z(z[5])
Z(z[4])
Z(z[7])
Z([3,'background-color:rgb(255, 255, 255);padding-top:15px;margin-top:15px;width:95%;margin-left:1.5%;border-radius:15px;box-shadow:1px 1px 16px rgb(206, 206, 206);padding-left:15rpx;'])
Z([[2,'=='],[[7],[3,'type']],[1,1]])
Z([[2,'=='],[[7],[3,'type']],[1,2]])
Z([3,'search_left_27'])
Z(z[12])
Z(z[13])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'SUBMIT']],[[2,'!='],[[6],[[7],[3,'applyVo']],[3,'currentStatus']],[1,'APPROVED']]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_24=true;
var x=['./cta/pages/form/form.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_24_1()
var hUH=_v()
_(r,hUH)
if(_oz(z,0,e,s,gg)){hUH.wxVkey=1
}
var oVH=_v()
_(r,oVH)
if(_oz(z,1,e,s,gg)){oVH.wxVkey=1
}
var cWH=_v()
_(r,cWH)
if(_oz(z,2,e,s,gg)){cWH.wxVkey=1
}
var oXH=_v()
_(r,oXH)
if(_oz(z,3,e,s,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(r,lYH)
if(_oz(z,4,e,s,gg)){lYH.wxVkey=1
}
var t1H=_v()
_(r,t1H)
var e2H=function(o4H,b3H,x5H,gg){
var f7H=_v()
_(x5H,f7H)
if(_oz(z,6,o4H,b3H,gg)){f7H.wxVkey=1
var c8H=_v()
_(f7H,c8H)
if(_oz(z,7,o4H,b3H,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
}
f7H.wxXCkey=1
return x5H
}
t1H.wxXCkey=2
_2z(z,5,e2H,e,s,gg,t1H,'item','index','')
var h9H=_v()
_(r,h9H)
var o0H=function(oBI,cAI,lCI,gg){
var tEI=_v()
_(lCI,tEI)
if(_oz(z,9,oBI,cAI,gg)){tEI.wxVkey=1
var eFI=_v()
_(tEI,eFI)
if(_oz(z,10,oBI,cAI,gg)){eFI.wxVkey=1
var bGI=_n('view')
_rz(z,bGI,'style',11,oBI,cAI,gg)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,12,oBI,cAI,gg)){oHI.wxVkey=1
}
var xII=_v()
_(bGI,xII)
if(_oz(z,13,oBI,cAI,gg)){xII.wxVkey=1
}
var oJI=_n('view')
_rz(z,oJI,'class',14,oBI,cAI,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,15,oBI,cAI,gg)){fKI.wxVkey=1
}
var cLI=_v()
_(oJI,cLI)
if(_oz(z,16,oBI,cAI,gg)){cLI.wxVkey=1
}
fKI.wxXCkey=1
cLI.wxXCkey=1
_(bGI,oJI)
oHI.wxXCkey=1
xII.wxXCkey=1
_(eFI,bGI)
}
eFI.wxXCkey=1
}
tEI.wxXCkey=1
return lCI
}
h9H.wxXCkey=2
_2z(z,8,o0H,e,s,gg,h9H,'item','index','')
var aZH=_v()
_(r,aZH)
if(_oz(z,17,e,s,gg)){aZH.wxVkey=1
}
hUH.wxXCkey=1
oVH.wxXCkey=1
cWH.wxXCkey=1
oXH.wxXCkey=1
lYH.wxXCkey=1
aZH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/form/form.wxml'] = [$gwx8_XC_24, './cta/pages/form/form.wxml'];else __wxAppCode__['cta/pages/form/form.wxml'] = $gwx8_XC_24( './cta/pages/form/form.wxml' );
	;__wxRoute = "cta/pages/form/form";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/form/form.js";define("cta/pages/form/form.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=getApp(),t=(require("../../../utils/util3"),require("../../../utils/util"));Page({data:{arrayItemCtjIndex:-1,stepCountIndex:8,arrayItemCtj:["CTJ-B800","CTJ-B600","CTJ-B500","CTJ-C400","CTJ-C200","CTJ-C100","CTJ-G1200","CTJ-G600"],arrayItemCtap1:["CPC-1000","CPC-600","CPC-T1000"],arrayItemCtap2:["CPC-300","CPC-200","CPC-100","CPC-50","CPC-T500","CPC-T250","CPC-T125"],arrayStopCount:["0","1","2","3","4","5","6","7","8"],id:null,readonly:"N",appid:null,editNum:0,openId:null,organizerId:null,orgName:"",commitmentUrl:null,planUrl:null,eMail:"",chargePerson:"",finalStop:0,chargePhone:"",showedit:!1,tournamentName:"XX杯",lstPlanData:[{stopNumber:1,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:2,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:3,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:4,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:5,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:6,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:7,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:8,planFinalFlag:!1,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""},{stopNumber:9,planFinalFlag:!0,openingDate:"",province:"",city:"",planAddress:"",category:"",subCategory:"",u18Man:"",u18Woman:"",u16Man:"",u16Woman:"",u14Man:"",u14Woman:"",u12Man:"",u12Woman:"",u10Man:"",u10Woman:"",contacts:"",contactPhone:""}],planList:[],categoryArr:["C","B","G"],categoryIndex:0,subCategoryArr:["400","200","100"],subCategoryIndex:0,subCategoryArrG:["800","600","400"],subCategoryArrB:["800","600","500"],subCategoryArrC:["400","200","100"],signMethodArr:["网球记报名","自有报名系统","不公开报名"],signMethodIndex:0,editModel:null,hasFinal:!1,stopCount:8,applyVo:null,bean:{category:"C",subCategory:"100",u18Man:"Y",u18Woman:"Y",u16Man:"Y",u16Woman:"Y",u14Man:"Y",u14Woman:"Y",u12Man:"Y",u12Woman:"Y",u10Man:"Y",u10Woman:"Y",openingDate:"",signMethod:"网球记报名",name:"",stopNumber:"",openingAddress:"",chargePerson:"",chargePhone:"",province:"",city:"",county:""},bean2:{category:"C",subCategory:"100",u18Man:"Y",u18Woman:"Y",u16Man:"Y",u16Woman:"Y",u14Man:"Y",u14Woman:"Y",u12Man:"Y",u12Woman:"Y",u10Man:"Y",u10Woman:"Y",openingDate:"",signMethod:"网球记报名",name:"",stopNumber:"",openingAddress:"",chargePerson:"",chargePhone:"",province:"",city:"",county:""}},bindAreaChange:function(a){console.info(a);var t=this.data.bean;t.province=a.detail.value[0],t.city=a.detail.value[1],t.county=a.detail.value[2],this.setData({bean:t})},switchFinal:function(a){var t=this.data.hasFinal;t=!t;var n=this.data.applyVo;n.haveFinals=t?"Y":"N";var e=n.stopCount+(t?1:0);this.setData({hasFinal:t,finalStop:e,applyVo:n})},changeStepNumber:function(a){console.log(a.detail.value);var t=this.data.applyVo;t.stopCount=Number.parseInt(a.detail.value);var n=Number.parseInt(a.detail.value)+(this.data.hasFinal?1:0);this.setData({stepCountIndex:a.detail.value,applyVo:t,finalStop:n})},bindPickerChangeLevel:function(a){console.log(a);var t=a.detail.value,n=a.target.dataset.index,e=this.data.type,i=this.data.partnerId,o=this.data.lstPlanData;o[n].subCategory="CTJ"==i?this.data.arrayItemCtj[t]:1==e?this.data.arrayItemCtap1[t]:this.data.arrayItemCtap2[t],this.setData({lstPlanData:o}),this.updateTournamentName()},updateTournamentName:function(a){var t=this.data.partnerId,n=this.data.type,e=this.data.lstPlanData;if("CTJ"==t)for(var i=0;i<e.length;i++){var o="2024"+this.data.applyVo.name+(e[i].planFinalFlag?"总决赛":"第"+(i+1)+"站")+"("+e[i].subCategory+")";e[i].name=o}else for(i=0;i<e.length;i++){var l="2024"+this.data.applyVo.name+(1==n?"":"第"+(i+1)+"站")+"("+e[i].subCategory+")";e[i].name=l}this.setData({lstPlanData:e})},bindChangeTournamentName:function(a){console.log(a);var t=this.data.applyVo;t.name=a.detail.value,this.setData({applyVo:t}),this.updateTournamentName()},bindChangeChargePerson:function(a){var t=this.data.applyVo;t.chargePerson=a.detail.value,this.setData({applyVo:t})},bindChangeChargePhone:function(a){var t=this.data.applyVo;t.chargePhone=a.detail.value,this.setData({applyVo:t})},bindChangeEmail:function(a){var t=this.data.applyVo;t.eMail=a.detail.value,this.setData({applyVo:t})},bindChangeStopContact:function(a){console.log(a);var t=a.detail.value,n=a.target.dataset.index,e=this.data.lstPlanData;e[n].contacts=t,this.setData({lstPlanData:e})},bindChangeStopTel:function(a){console.log(a);var t=a.detail.value,n=a.target.dataset.index,e=this.data.lstPlanData;e[n].contactPhone=t,this.setData({lstPlanData:e})},bindChangePlanDate:function(a){console.log(a);var t=a.detail.value,n=a.target.dataset.index,e=this.data.lstPlanData;e[n].openingDate=t,this.setData({lstPlanData:e})},bindRegionChange:function(a){console.log(a);var t=a.detail.value[0],n=a.detail.value[1],e=a.target.dataset.index,i=this.data.lstPlanData;i[e].province=t,i[e].city=n,this.setData({lstPlanData:i})},bindsignMethodChange:function(a){console.log(a);var t=this.data.signMethodArr[a.detail.value],n=a.target.dataset.index,e=this.data.lstPlanData;e[n].signMethod=t,this.setData({lstPlanData:e})},checkboxChange:function(a){var t=a.detail.value;console.log(t);var n=a.target.dataset.index,e=this.data.lstPlanData;e[n].u18Man="N",e[n].u18Woman="N",e[n].u16Man="N",e[n].u16Woman="N",e[n].u14Man="N",e[n].u14Woman="N",e[n].u12Man="N",e[n].u12Woman="N",e[n].u10Man="N",e[n].u10Woman="N";for(var i=0;i<t.length;i++)"u18Man"==t[i]&&(e[n].u18Man="Y"),"u18Woman"==t[i]&&(e[n].u18Woman="Y"),"u16Man"==t[i]&&(e[n].u16Man="Y"),"u16Woman"==t[i]&&(e[n].u16Woman="Y"),"u14Man"==t[i]&&(e[n].u14Man="Y"),"u14Woman"==t[i]&&(e[n].u14Woman="Y"),"u12Man"==t[i]&&(e[n].u12Man="Y"),"u12Woman"==t[i]&&(e[n].u12Woman="Y"),"u10Man"==t[i]&&(e[n].u10Man="Y"),"u10Woman"==t[i]&&(e[n].u10Woman="Y");this.setData({lstPlanData:e})},bindchange1:function(a){this.setData({index:a.detail.value})},reset:function(a){this.setData({current:1,currentList:[],arrayItemCtjIndex:-1,groupType:"1",indexType:0,indexUType:0,uType:"U18",region:[],province:"",city:"",year:"",playerName:"",playerAge:""})},inputPlan:function(a){var t=this.data.bean;if("name"==a.target.id){var n=a.detail.value;t.name=n,this.setData({bean:t})}if("stopNumber"==a.target.id){var e=a.detail.value;t.stopNumber=e,this.setData({bean:t})}if("openingAddress"==a.target.id){var i=a.detail.value;t.openingAddress=i,this.setData({bean:t})}if("contacts"==a.target.id){var o=a.detail.value;t.contacts=o,this.setData({bean:t})}if("contactPhone"==a.target.id){var l=a.detail.value;t.contactPhone=l,this.setData({bean:t})}},cancelpaln:function(){this.setData({showedit:!1,editNum:0,bean:this.data.bean2})},rebuildPlanList:function(){var a=new Array;null!=this.data.plan1&&a.push(this.data.plan1),null!=this.data.plan2&&a.push(this.data.plan2),null!=this.data.plan3&&a.push(this.data.plan3),null!=this.data.plan4&&a.push(this.data.plan4),null!=this.data.plan5&&a.push(this.data.plan5),null!=this.data.plan6&&a.push(this.data.plan6),null!=this.data.plan7&&a.push(this.data.plan7),null!=this.data.plan8&&a.push(this.data.plan8),null!=this.data.plan9&&a.push(this.data.plan9),this.setData({planList:a})},delplan:function(a){var t=this;if(9==a.currentTarget.dataset.id){if(0==this.data.planflag9)return;wx.showModal({title:"确定删除第9站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del9()}})}if(8==a.currentTarget.dataset.id){if(0==this.data.planflag8)return;wx.showModal({title:"确定删除第8站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del8()}})}if(7==a.currentTarget.dataset.id){if(0==this.data.planflag7)return;wx.showModal({title:"确定删除第7站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del7()}})}if(6==a.currentTarget.dataset.id){if(0==this.data.planflag6)return;wx.showModal({title:"确定删除第6站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del6()}})}if(5==a.currentTarget.dataset.id){if(0==this.data.planflag5)return;wx.showModal({title:"确定删除第5站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del5()}})}if(4==a.currentTarget.dataset.id){if(0==this.data.planflag4)return;wx.showModal({title:"确定删除第4站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del4()}})}if(3==a.currentTarget.dataset.id){if(0==this.data.planflag3)return;wx.showModal({title:"确定删除第3站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del3()}})}if(2==a.currentTarget.dataset.id){if(0==this.data.planflag2)return;wx.showModal({title:"确定删除第2站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del2()}})}if(1==a.currentTarget.dataset.id){if(0==this.data.planflag1)return;wx.showModal({title:"确定删除第1站计划",content:"",complete:function(a){a.cancel,a.confirm&&t.del1()}})}},edit1:function(){1==this.data.planflag1&&this.setData({bean:this.data.plan1}),this.setData({showedit:!0,editNum:1})},del1:function(){console.info("del--1"),null!=this.data.plan1&&(this.setData({plan1:null,planflag1:!1}),null!=this.data.plan2&&this.setData({plan1:this.data.plan2,planflag1:!0}),this.del2(),this.rebuildPlanList())},edit2:function(){0!=this.data.planflag1?(1==this.data.planflag2&&this.setData({bean:this.data.plan2}),this.setData({showedit:!0,editNum:2})):this.edit1()},del2:function(){console.info("del--2"),null!=this.data.plan2&&(this.setData({plan2:null,planflag2:!1}),null!=this.data.plan3&&this.setData({plan2:this.data.plan3,planflag2:!0}),this.del3(),console.info(this.data.plan2),this.rebuildPlanList())},edit3:function(){0!=this.data.planflag2?(1==this.data.planflag3&&this.setData({bean:this.data.plan3}),this.setData({showedit:!0,editNum:3})):this.edit2()},del3:function(){console.info("del--3"),null!=this.data.plan3&&(this.setData({plan3:null,planflag3:!1}),null!=this.data.plan4&&this.setData({plan3:this.data.plan4,planflag3:!0}),this.del4(),this.rebuildPlanList())},edit4:function(){0!=this.data.planflag3?(1==this.data.planflag4&&this.setData({bean:this.data.plan4}),this.setData({showedit:!0,editNum:4})):this.edit3()},del4:function(){console.info("del--4"),null!=this.data.plan4&&(this.setData({plan4:null,planflag4:!1}),null!=this.data.plan5&&this.setData({plan4:this.data.plan5,planflag4:!0}),this.del5(),this.rebuildPlanList())},edit5:function(){0!=this.data.planflag4?(1==this.data.planflag5&&this.setData({bean:this.data.plan5}),this.setData({showedit:!0,editNum:5})):this.edit4()},del5:function(){console.info("del--5"),null!=this.data.plan5&&(this.setData({plan5:null,planflag5:!1}),null!=this.data.plan6&&this.setData({plan5:this.data.plan6,planflag5:!0}),this.del6(),this.rebuildPlanList())},edit6:function(){0!=this.data.planflag5?(1==this.data.planflag6&&this.setData({bean:this.data.plan6}),this.setData({showedit:!0,editNum:6})):this.edit5()},del6:function(){console.info("del--6"),null!=this.data.plan6&&(this.setData({plan6:null,planflag6:!1}),null!=this.data.plan7&&this.setData({plan6:this.data.plan7,planflag6:!0}),this.del7(),this.rebuildPlanList())},edit7:function(){0!=this.data.planflag6?(1==this.data.planflag7&&this.setData({bean:this.data.plan7}),this.setData({showedit:!0,editNum:7})):this.edit6()},del7:function(){console.info("del--7"),null!=this.data.plan7&&(this.setData({plan7:null,planflag7:!1}),null!=this.data.plan8&&this.setData({plan7:this.data.plan8,planflag7:!0}),this.del8(),this.rebuildPlanList())},edit8:function(){0!=this.data.planflag7?(1==this.data.planflag8&&this.setData({bean:this.data.plan8}),this.setData({showedit:!0,editNum:8})):this.edit7()},del8:function(){console.info("del--8"),null!=this.data.plan8&&(this.setData({plan8:null,planflag8:!1}),null!=this.data.plan9&&this.setData({plan8:this.data.plan9,planflag8:!0}),this.del9(),this.rebuildPlanList())},edit9:function(){0!=this.data.planflag8?(1==this.data.planflag9&&this.setData({bean:this.data.plan9}),this.setData({showedit:!0,editNum:9})):this.edit8()},del9:function(){console.info("del--9"),null!=this.data.plan9&&(this.setData({plan9:null,planflag9:!1}),this.rebuildPlanList())},inputApply:function(a){console.info(a),"eMail"==a.target.id?this.setData({eMail:a.detail.value}):"chargePerson"==a.target.id?this.setData({chargePerson:a.detail.value}):"chargePhone"==a.target.id&&this.setData({chargePhone:a.detail.value})},saveApply:function(){var n=this.data.applyVo,e=this.data.partnerId;if(null!=n.name&&""!=n.name)if(console.log(n.name.toUpperCase()),-1==n.name.toUpperCase().indexOf("UTR"))if(null!=n.chargePerson&&""!=n.chargePerson)if(null!=n.chargePhone&&""!=n.chargePhone)if(null!=n.eMail&&""!=n.eMail){var i=n.stopCount;if(0!=i||this.data.hasFinal){for(var o=this.data.lstPlanData,l=new Array,s=0;s<i;s++){if(!(u=o[s]).subCategory)return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需选择赛事级别",showCancel:!1,content:"",complete:function(a){}});if(!u.contacts)return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需填写联系人信息",showCancel:!1,content:"",complete:function(a){}});if(!u.contactPhone)return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需填写联系人电话",showCancel:!1,content:"",complete:function(a){}});if(!u.openingDate)return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需选择举办时间",showCancel:!1,content:"",complete:function(a){}});if(!u.province||!u.city)return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需选择举办地点",showCancel:!1,content:"",complete:function(a){}});if(!("CTJ"!=e||"N"!=u.u10Man&&u.u10Man||"N"!=u.u10Woman&&u.u10Woman||"N"!=u.u12Man&&u.u12Man||"N"!=u.u12Woman&&u.u12Woman||"N"!=u.u14Man&&u.u14Man||"N"!=u.u14Woman&&u.u14Woman||"N"!=u.u16Man&&u.u16Man||"N"!=u.u16Woman&&u.u16Woman||"N"!=u.u18Man&&u.u18Man||"N"!=u.u18Woman&&u.u18Woman))return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需选择申办组别",showCancel:!1,content:"",complete:function(a){}});if(!u.signMethod)return void wx.showModal({title:"第"+u.stopNumber+"站赛事计划需选择报名方式",showCancel:!1,content:"",complete:function(a){}});l.push(u)}if("Y"==n.haveFinals){var u;if(!(u=o[8]).subCategory)return void wx.showModal({title:"总决赛计划需选择赛事级别",showCancel:!1,content:"",complete:function(a){}});if(!u.contacts)return void wx.showModal({title:"总决赛计划需填写联系人信息",showCancel:!1,content:"",complete:function(a){}});if(!u.contactPhone)return void wx.showModal({title:"总决赛计划需填写联系人电话",showCancel:!1,content:"",complete:function(a){}});if(!u.openingDate)return void wx.showModal({title:"总决赛计划需选择举办时间",showCancel:!1,content:"",complete:function(a){}});if(!u.province||!u.city)return void wx.showModal({title:"总决赛计划需选择举办地点",showCancel:!1,content:"",complete:function(a){}});if(!("N"!=u.u10Man&&u.u10Man||"N"!=u.u10Woman&&u.u10Woman||"N"!=u.u12Man&&u.u12Man||"N"!=u.u12Woman&&u.u12Woman||"N"!=u.u14Man&&u.u14Man||"N"!=u.u14Woman&&u.u14Woman||"N"!=u.u16Man&&u.u16Man||"N"!=u.u16Woman&&u.u16Woman||"N"!=u.u18Man&&u.u18Man||"N"!=u.u18Woman&&u.u18Woman))return void wx.showModal({title:"总决赛计划需选择申办组别",showCancel:!1,content:"",complete:function(a){}});if(!u.signMethod)return void wx.showModal({title:"总决赛计划需选择报名方式",showCancel:!1,content:"",complete:function(a){}});l.push(u)}n.planList=l,n.wxOpenid=wx.getStorageSync("openId"),console.info(n),0==n.planList.length||(n.remarks="READY",null==n.id?t.post(a.globalData.url+"tp-base/api/ctjtournamentapplyinfo/submit",n,(function(a){200!=a.data.code?wx.showModal({title:"提示",content:res.data.msg,showCancel:!1,complete:function(a){}}):wx.navigateBack()})):t.post(a.globalData.url+"tp-base/api/ctjtournamentapplyinfo/update",n,(function(a){200!=a.data.code?wx.showModal({title:"提示",content:a.data.msg,showCancel:!1,complete:function(a){}}):wx.navigateBack()})))}else wx.showModal({title:"至少申请一站分站赛或总决赛计划",showCancel:!1,content:"",complete:function(a){}})}else wx.showModal({title:"请输入电子邮箱",showCancel:!1,content:"",complete:function(a){}});else wx.showModal({title:"请输入负责电话",showCancel:!1,content:"",complete:function(a){}});else wx.showModal({title:"请输入负责人",showCancel:!1,content:"",complete:function(a){}});else wx.showModal({title:"不接受已经纳入国外积分系列赛事的申请",showCancel:!1,content:"",complete:function(a){}});else wx.showModal({title:"请输入申请赛事名",showCancel:!1,content:"",complete:function(a){}})},cancelApply:function(){console.info(3423),wx.removeStorage({key:"editkey"}),wx.navigateBack()},bindDateChange:function(a){var t=this.data.bean,n=a.detail.value;t.openingDate=n,this.setData({bean:t,editModel:t})},switchu16w:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u16Woman=n,this.setData({bean:t})},switchu16m:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u16Man=n,this.setData({bean:t})},switchu14w:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u14Woman=n,this.setData({bean:t})},switchu14m:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u14Man=n,this.setData({bean:t})},switchu12w:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u12Woman=n,this.setData({bean:t})},switchu12m:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u12Man=n,this.setData({bean:t})},switchu10m:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u10Man=n,this.setData({bean:t})},switchu10w:function(a){var t=this.data.bean,n="N";1==a.detail.value&&(n="Y"),t.u10Woman=n,this.setData({bean:t})},bindsubcategoryChange:function(a){this.setData({subCategoryIndex:a.detail.value});var t=this.data.bean,n=this.data.subCategoryArr[this.data.subCategoryIndex];t.subCategory=n,this.setData({bean:t})},changeSubCategoryList:function(a){this.setData({categoryIndex:a});var t=this.data.bean,n=this.data.categoryArr[this.data.categoryIndex];t.category=n,this.setData({bean:t}),"G"==n?(this.setData({subCategoryArr:this.data.subCategoryArrG}),t.subCategory=this.data.subCategoryArrG[0]):"B"==n?(this.setData({subCategoryArr:this.data.subCategoryArrB}),t.subCategory=this.data.subCategoryArrB[0]):"C"==n&&(this.setData({subCategoryArr:this.data.subCategoryArrC}),t.subCategory=this.data.subCategoryArrC[0]),this.setData({bean:t})},bindcategoryChange:function(a){this.changeSubCategoryList(a.detail.value)},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},getOrg:function(){var n=this;t.requestGet(a.globalData.url+"tp-base/api/organizerinfo/checkdetail",{wxOpenid:wx.getStorageSync("openId"),partnerId:n.data.partnerId},(function(e){200==e.data.code?(n.setData({orgName:e.data.data.orgName,organizerId:e.data.data.id}),t.requestGet(a.globalData.url+"tp-base/api/ctjtournamentapplyinfo/getApplyAndPlanByOrganizerId",{organizerId:e.data.data.id,partnerId:n.data.partnerId,type:n.data.type},(function(a){if(200!=a.statusCode);else{for(var t=n.data.lstPlanData,e=0;e<a.data.planList.length;e++){var i=a.data.planList[e].stopNumber;t[i-1]=a.data.planList[e],9==i&&(t[i-1].planFinalFlag=!0)}var o=a.data.stopCount;"CTAP"==n.data.partnerId&&1==n.data.type&&(o=1,a.data.stopCount=1);var l="Y"==a.data.haveFinals;"CTAP"==n.data.partnerId&&(l=!1);var s=Number.parseInt(a.data.stopCount)+(l?1:0);n.setData({eMail:a.data.eMail,id:a.data.id,appid:a.data.id,chargePerson:a.data.chargePerson,chargePhone:a.data.chargePhone,planUrl:a.data.planUrl,commitmentUrl:a.data.commitmentUrl,applyVo:a.data,stepCountIndex:o,lstPlanData:t,hasFinal:l,finalStop:s}),n.updateTournamentName()}}))):wx.navigateTo({url:"/cta/pages/organizer/organizer"})}))},onLoad:function(a){var t=a.partnerId,n=a.type;this.setData({readonly:e,partnerId:t,type:n}),this.getOrg();var e=a.readonly?a.readonly:"N"}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/form/form.js'});require("cta/pages/form/form.js");$gwx8_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
function gz$gwx8_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/image/fdImg/img_left_b.png'])
Z([3,'#fff'])
Z([3,'趣味赛荣誉等级'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#764700']])
Z([[7],[3,'isShowNavi']])
Z([[2,'<'],[[6],[[7],[3,'childList']],[3,'length']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'childList']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_25=true;
var x=['./cta/pages/gloryRank/gloryRank.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var cOI=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,cOI)
var oNI=_v()
_(r,oNI)
if(_oz(z,5,e,s,gg)){oNI.wxVkey=1
var oPI=_v()
_(oNI,oPI)
if(_oz(z,6,e,s,gg)){oPI.wxVkey=1
}
oPI.wxXCkey=1
}
oNI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/gloryRank/gloryRank.wxml'] = [$gwx8_XC_25, './cta/pages/gloryRank/gloryRank.wxml'];else __wxAppCode__['cta/pages/gloryRank/gloryRank.wxml'] = $gwx8_XC_25( './cta/pages/gloryRank/gloryRank.wxml' );
	;__wxRoute = "cta/pages/gloryRank/gloryRank";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/gloryRank/gloryRank.js";define("cta/pages/gloryRank/gloryRank.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../utils/fdUtil"),n=require("../../../utils/util");Page({data:{isBindChildSel:!0,relationType:"",relationTypeList:["父亲","母亲","爷爷","奶奶","姥爷","姥姥","教练","其他"],name:"",idNumber:"",childList:[],currentChildIdx:0,rankType:[{type:"U8",isSel:!0},{type:"U6"},{type:"U5"},{type:"U4"}],currentRankType:"U8",myScore:0,mySchool:"",myUnit:"",myLevelTime:"",myRankItem:{},showStar:1,nodataRankImg:"../../images/fdImg/gloryRank/rank_1_nor.png",rankList:[{maxScore:10,rankTitle:"铂金",rankScore:"1~10分",rankImg:"../../images/fdImg/gloryRank/rank_1.png",rankNorImg:"../../images/fdImg/gloryRank/rank_1_nor.png"},{maxScore:20,rankTitle:"钻石",rankScore:"11~20分",rankImg:"../../images/fdImg/gloryRank/rank_2.png",rankNorImg:"../../images/fdImg/gloryRank/rank_2_nor.png"},{maxScore:30,rankTitle:"晨星",rankScore:"21~30分",rankImg:"../../images/fdImg/gloryRank/rank_3.png",rankNorImg:"../../images/fdImg/gloryRank/rank_3_nor.png"},{maxScore:40,rankTitle:"皓月",rankScore:"31~40分",rankImg:"../../images/fdImg/gloryRank/rank_4.png",rankNorImg:"../../images/fdImg/gloryRank/rank_4_nor.png"},{maxScore:50,rankTitle:"曙光",rankScore:"41~50分",rankImg:"../../images/fdImg/gloryRank/rank_5.png",rankNorImg:"../../images/fdImg/gloryRank/rank_5_nor.png"},{maxScore:60,rankTitle:"战神",rankScore:"51~60分",rankImg:"../../images/fdImg/gloryRank/rank_6.png",rankNorImg:"../../images/fdImg/gloryRank/rank_6_nor.png"},{maxScore:70,rankTitle:"荣耀",rankScore:"61~70分",rankImg:"../../images/fdImg/gloryRank/rank_7.png",rankNorImg:"../../images/fdImg/gloryRank/rank_7_nor.png"},{maxScore:80,rankTitle:"元勋",rankScore:"71~80分",rankImg:"../../images/fdImg/gloryRank/rank_8.png",rankNorImg:"../../images/fdImg/gloryRank/rank_8_nor.png"},{maxScore:90,rankTitle:"至尊",rankScore:"81~90分",rankImg:"../../images/fdImg/gloryRank/rank_9.png",rankNorImg:"../../images/fdImg/gloryRank/rank_9_nor.png"},{maxScore:100,rankTitle:"金榜",rankScore:"91~100分",rankImg:"../../images/fdImg/gloryRank/rank_10.png",rankNorImg:"../../images/fdImg/gloryRank/rank_10_nor.png"}]},growthRecordAction:function(){this.underDevelopAction()},pushBtnAction:function(){this.data.name?this.data.idNumber?this.data.relationType?this.requestService():a.showFaileAction("请选择与注册人的关系"):a.showFaileAction("请输入证件号"):a.showFaileAction("请输入实名")},requestService:function(){var t={action:3,wxOpenid:wx.getStorageSync("openId"),name:this.data.name,idNumber:this.data.idNumber};console.log("打印一下参数---》",t);var e=this;n.post(getApp().globalData.url+"tp-base/api/mini-member-info/relation",t,(function(n){console.log("=====>",n),200==n.data.code?(a.showSucAction("绑定成功"),e.getDataAction()):a.showFaileAction(n.data.msg)}))},myInputAction:function(a){var n=a.currentTarget.dataset.type,t=a.detail.value;"name"==n?this.data.name=t:"idNumber"==n&&(this.data.idNumber=t)},relationTypeSel:function(a){var n=this.data.relationTypeList[parseInt(a.detail.value)];this.setData({relationType:n})},selRankType:function(a){var n=a.currentTarget.dataset.index;this.data.rankType.forEach((function(a,t){a.isSel=n==t}));this.setData({currentRankType:this.data.rankType[n].type,rankType:this.data.rankType}),this.checkCurrentLevel()},selChildAction:function(a){var n=a.currentTarget.dataset.index;this.data.childList.forEach((function(a,t){a.isSel=n==t}));this.setData({isBindChildSel:!1,currentChildIdx:n,childList:this.data.childList}),this.checkCurrentLevel()},selBindAction:function(){this.data.childList.forEach((function(a){a.isSel=!1}));this.setData({childList:this.data.childList,isBindChildSel:!0})},onPageScroll:function(a){a.scrollTop>50?this.setData({isShowNavi:!0}):this.setData({isShowNavi:!1})},underDevelopAction:function(){a.showSucAction("功能开发中")},checkCurrentLevel:function(){var a=this.data.childList[this.data.currentChildIdx];if(this.data.myScore=0,this.data.myUnit="",this.data.mySchool="",this.data.myLevelTime="",a.ranking)if(a.ranking[this.data.currentRankType]){var n=a.ranking[this.data.currentRankType].integralTotal;this.data.myScore=n>100?100:n,this.data.myLevelTime=a.ranking[this.data.currentRankType].integralLevelDate,this.data.myUnit=a.ranking[this.data.currentRankType].unit?a.ranking[this.data.currentRankType].unit:a.unit,this.data.mySchool=a.ranking[this.data.currentRankType].school?a.ranking[this.data.currentRankType].school:a.school}else this.data.myUnit=a.unit,this.data.mySchool=a.school;else this.data.myUnit=a.unit,this.data.mySchool=a.school;var t=this,e="";this.data.rankList.forEach((function(a){t.data.myScore>=a.maxScore-9&&t.data.myScore<=a.maxScore&&(e=a),a.maxScore-9<=t.data.myScore?a.isComplete=!0:a.isComplete=!1})),this.setData({myRankItem:e,showStar:0==t.data.myScore?0:t.data.myScore%10==0?10:t.data.myScore%10,rankList:t.data.rankList,myScore:t.data.myScore,myUnit:t.data.myUnit,mySchool:t.data.mySchool,myLevelTime:t.data.myLevelTime})},getDataAction:function(){var t=wx.getStorageSync("openId"),e=this;n.requestGet(getApp().globalData.url+"tp-base/api/mini-honour-ranking/ranking/"+t,{},(function(n){if(console.log("荣耀榜获取的数据==》",n),200==n.data.code){var t=n.data.data?n.data.data:[];t.length>0?(t.forEach((function(a,n){a.isSel=0==n})),e.setData({currentChildIdx:0,isBindChildSel:!1,childList:t}),e.checkCurrentLevel()):e.setData({isBindChildSel:!0})}else a.showFaileAction(n.data.msg)}))},onLoad:function(a){this.getDataAction()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/gloryRank/gloryRank.js'});require("cta/pages/gloryRank/gloryRank.js");$gwx8_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_26 || [];
function gz$gwx8_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'/image/fdImg/img_left_b.png'])
Z([3,'#fff'])
Z([3,'趣味赛荣誉榜'])
Z([[2,'?:'],[[7],[3,'isShowNavi']],[1,'#000'],[1,'#764700']])
Z([[7],[3,'isShowNavi']])
Z([3,'rankingContainer'])
Z([[2,'!='],[[7],[3,'dataType']],[1,3]])
Z(z[6])
Z([[7],[3,'rankingList']])
Z([3,'index'])
Z([[2,'<='],[[6],[[7],[3,'item']],[3,'ranking']],[1,3]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'rankingList']],[3,'length']],[1,0]],[[2,'!='],[[7],[3,'dataType']],[1,3]]])
Z([[2,'=='],[[7],[3,'dataType']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_26=true;
var x=['./cta/pages/honourRanking/honourRanking.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_26_1()
var aRI=_mz(z,'navi',['selfMethods',-1,'backIcon',0,'barColor',1,'navTitle',1,'navTitleColor',2,'showNavi',3],[],e,s,gg)
_(r,aRI)
var tSI=_n('view')
_rz(z,tSI,'class',5,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,6,e,s,gg)){eTI.wxVkey=1
}
var bUI=_v()
_(tSI,bUI)
if(_oz(z,7,e,s,gg)){bUI.wxVkey=1
}
var oXI=_v()
_(tSI,oXI)
var fYI=function(h1I,cZI,o2I,gg){
var o4I=_v()
_(o2I,o4I)
if(_oz(z,10,h1I,cZI,gg)){o4I.wxVkey=1
}
o4I.wxXCkey=1
return o2I
}
oXI.wxXCkey=2
_2z(z,8,fYI,e,s,gg,oXI,'item','index','index')
var oVI=_v()
_(tSI,oVI)
if(_oz(z,11,e,s,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(tSI,xWI)
if(_oz(z,12,e,s,gg)){xWI.wxVkey=1
}
eTI.wxXCkey=1
bUI.wxXCkey=1
oVI.wxXCkey=1
xWI.wxXCkey=1
_(r,tSI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/honourRanking/honourRanking.wxml'] = [$gwx8_XC_26, './cta/pages/honourRanking/honourRanking.wxml'];else __wxAppCode__['cta/pages/honourRanking/honourRanking.wxml'] = $gwx8_XC_26( './cta/pages/honourRanking/honourRanking.wxml' );
	;__wxRoute = "cta/pages/honourRanking/honourRanking";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/honourRanking/honourRanking.js";define("cta/pages/honourRanking/honourRanking.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var a=require("../../../utils/fdUtil"),t=require("../../../utils/util"),n=getApp();Page({data:{childList:[],dataType:"",currentChild:"",currentRank:"",areaShow:"",province:"",city:"",tagList:[{title:"U8"},{title:"U5"},{title:"U6"},{title:"U4"}],currentTag:"U8",searchStr:"",current:1,hasMoreData:!0,rankingList:[],cityList:[],honourList:[{maxScore:10,rankTitle:"铂金",rankScore:"1~10分",rankImg:"../../images/fdImg/gloryRank/rank_1.png",rankNorImg:"../../images/fdImg/gloryRank/rank_1_nor.png"},{maxScore:20,rankTitle:"钻石",rankScore:"11~20分",rankImg:"../../images/fdImg/gloryRank/rank_2.png",rankNorImg:"../../images/fdImg/gloryRank/rank_2_nor.png"},{maxScore:30,rankTitle:"晨星",rankScore:"21~30分",rankImg:"../../images/fdImg/gloryRank/rank_3.png",rankNorImg:"../../images/fdImg/gloryRank/rank_3_nor.png"},{maxScore:40,rankTitle:"皓月",rankScore:"31~40分",rankImg:"../../images/fdImg/gloryRank/rank_4.png",rankNorImg:"../../images/fdImg/gloryRank/rank_4_nor.png"},{maxScore:50,rankTitle:"曙光",rankScore:"41~50分",rankImg:"../../images/fdImg/gloryRank/rank_5.png",rankNorImg:"../../images/fdImg/gloryRank/rank_5_nor.png"},{maxScore:60,rankTitle:"战神",rankScore:"51~60分",rankImg:"../../images/fdImg/gloryRank/rank_6.png",rankNorImg:"../../images/fdImg/gloryRank/rank_6_nor.png"},{maxScore:70,rankTitle:"荣耀",rankScore:"61~70分",rankImg:"../../images/fdImg/gloryRank/rank_7.png",rankNorImg:"../../images/fdImg/gloryRank/rank_7_nor.png"},{maxScore:80,rankTitle:"元勋",rankScore:"71~80分",rankImg:"../../images/fdImg/gloryRank/rank_8.png",rankNorImg:"../../images/fdImg/gloryRank/rank_8_nor.png"},{maxScore:90,rankTitle:"至尊",rankScore:"81~90分",rankImg:"../../images/fdImg/gloryRank/rank_9.png",rankNorImg:"../../images/fdImg/gloryRank/rank_9_nor.png"},{maxScore:100,rankTitle:"金榜",rankScore:"91~100分",rankImg:"../../images/fdImg/gloryRank/rank_10.png",rankNorImg:"../../images/fdImg/gloryRank/rank_10_nor.png"}]},selDataForCity:function(a){var t=a.currentTarget.dataset.index,n=this.data.cityList[t],r=n.city,i=n.province,e=this.dealProvinceAndCity(i,r);this.setData({areaShow:e.province+e.city,province:e.province,city:e.city,current:1}),this.getDataList(!0),this.getCurrentRank()},getCurrentRank:function(){this.data.currentRank="";var r=this.data.currentTag,i=this.data.currentChild.idNumber,e=this.data.province?this.data.province:this.data.city,o=this.data.city;if(o){var s=n.globalData.url+"tp-base/api/mini-city-ranking/myRanking/"+i+"/"+e+"/"+o+"/"+r+"/ ",c=this;t.requestGet(s,{},(function(t){200==t.data.code?t.data.data&&c.setData({currentRank:t.data.data}):a.showFaileAction(t.data.msg)}))}},selChildAction:function(a){var t=a.currentTarget.dataset.index;this.data.childList.forEach((function(a,n){a.isSel=t==n}));this.setData({childList:this.data.childList,currentChild:this.data.childList[t]}),this.getCurrentRank()},changeArea:function(a){console.log(a.detail.value);var t=a.detail.value,n=t[0],r="";t.length>=2&&(r=t[1]);var i=this.dealProvinceAndCity(n,r);this.setData({areaShow:i.province+i.city,province:i.province,city:i.city,current:1}),this.getDataList(!0),this.getCurrentRank()},dealProvinceAndCity:function(a,t){var n={province:a,city:t};return console.log("=====>>>",n),a.includes("省")?a.includes("黑龙江")?n.province=a.substring(0,3):n.province=a.substring(0,2):a.includes("北京")||a.includes("上海")||a.includes("天津")||a.includes("重庆")||a.includes("市")||a.includes("香港")||a.includes("澳门")?n.province="":a.includes("内蒙古")?n.province=a.substring(0,3):(a.includes("广西")||a.includes("西藏")||a.includes("宁夏")||a.includes("新疆"))&&(n.province=a.substring(0,2)),t.includes("市")&&(n.city=t.replace("市","")),n},searchAction:function(a){this.data.searchStr=a.detail.value,this.data.current=1,this.getDataList()},selTagAction:function(a){var t=a.currentTarget.dataset.index;if(this.data.tagList[t].title!=this.data.currentTag){var n="";this.data.tagList.forEach((function(a,r){a.isSel=!1,t==r&&(a.isSel=!0,n=a.title)})),this.data.currentTag=n;this.setData({tagList:this.data.tagList,currentTag:this.data.currentTag,current:1}),this.getCurrentRank(),this.getDataList()}},onPageScroll:function(a){a.scrollTop>50?this.setData({isShowNavi:!0}):this.setData({isShowNavi:!1})},getChildRank:function(){var r=wx.getStorageSync("openId"),i=this;t.requestGet(n.globalData.url+"tp-base/api/mini-member-info/myChild/"+r,{},(function(t){if(console.log("孩子列表=====>",t),200==t.data.code){var n=t.data.data?t.data.data:[];n.length>0&&(n.forEach((function(a,t){a.isSel=0==t})),i.setData({childList:n,currentChild:n[0]}),i.getCurrentRank())}else a.showFaileAction(t.data.msg)}))},getDataList:function(r){var i={rankProvince:this.data.province,rankCity:this.data.city,keywords:this.data.searchStr,current:this.data.current,itemType:this.data.currentTag,itemGroup:" ",bigItem:!1},e=this;console.log("=参数===>",i),t.requestGet(n.globalData.url+"tp-base/api/mini-city-ranking/list1",i,(function(t){if(console.log("当前获取的数据==》",t),200==t.data.code){var n=t.data.data.dataType;if(1==n||2==n){var i=t.data.data.itemTypeAndGroup,o=!1;e.data.tagList.forEach((function(a){r&&(a.isSel=!1),i.includes(a.title)?(a.enable=!0,!o&&r&&a.title==i[0]&&(console.log("=====>>>",a.title),e.setData({currentTag:a.title}),a.isSel=!0,o=!0)):a.enable=!1}));var s=t.data.data.page.records?t.data.data.page.records:[];1==e.data.current&&e.setData({rankingList:[]});var c=e.data.rankingList.concat(s);c.forEach((function(a){var t=a.pointRanking>100?100:0==a.pointRanking?1:a.pointRanking;a.showStar=0==t?1:t%10==0?10:t%10;var n=parseInt((t-1)/10);a.honourImg=e.data.honourList[n].rankImg,a.honourTitle=e.data.honourList[n].rankTitle})),e.setData({dataType:n,cityList:[],tagList:e.data.tagList,rankingList:c}),t.data.data.page.current===t.data.data.page.pages?e.data.hasMoreData=!1:t.data.data.page.current<t.data.data.page.pages&&(e.data.hasMoreData=!0)}else if(3==n){var g=t.data.data.city?t.data.data.city:[],d=[];g.forEach((function(a){var t=a.split("-"),n={city:t[0],province:t[1]};d.push(n)})),e.setData({rankingList:[],cityList:d,dataType:n})}}else a.showFaileAction(t.data.msg)}))},onLoad:function(a){var t=wx.getStorageSync("city"),n=wx.getStorageSync("province"),r=this.dealProvinceAndCity(n,t);this.setData({areaShow:r.province+r.city,province:r.province,city:r.city,current:1}),this.getDataList(!0),this.getChildRank()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.setData({current:1}),this.getDataList(!0),setTimeout((function(){wx.stopPullDownRefresh()}),500)},onReachBottom:function(){console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.data.hasMoreData&&(this.data.current++,this.getDataList())},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/honourRanking/honourRanking.js'});require("cta/pages/honourRanking/honourRanking.js");$gwx8_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_27 || [];
function gz$gwx8_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([3,'search1'])
Z([3,'search'])
Z([3,'search_left'])
Z([3,'bindPickerChangeUType'])
Z([[7],[3,'uType_array']])
Z([3,'name'])
Z([[2,'=='],[[7],[3,'indexUType']],[[2,'-'],[1,1]]])
Z([3,'bindPickerChangeType'])
Z([[7],[3,'itemType_array']])
Z(z[6])
Z([[2,'=='],[[7],[3,'indexType']],[[2,'-'],[1,1]]])
Z(z[1])
Z(z[2])
Z(z[3])
Z([3,'bindPickerChangeCPCType'])
Z([[7],[3,'cpcType_array']])
Z(z[6])
Z([[2,'=='],[[7],[3,'indexCPCType']],[[2,'-'],[1,1]]])
Z([3,'section text_input'])
Z([[2,'=='],[[6],[[6],[[7],[3,'cpcType_array']],[[7],[3,'indexCPCType']]],[3,'name']],[1,'团体组']])
Z([3,'bindPickerChangeCPCGroup'])
Z([[7],[3,'cpcTeamGroup_array']])
Z(z[6])
Z([[2,'=='],[[7],[3,'indexCPCGroup']],[[2,'-'],[1,1]]])
Z(z[21])
Z([[7],[3,'cpcGroup_array']])
Z(z[6])
Z(z[24])
Z([[2,'=='],[[7],[3,'rankType']],[1,'CTJ']])
Z([[2,'=='],[[7],[3,'rankType']],[1,'CPT']])
Z([[2,'=='],[[7],[3,'rankType']],[1,'CTR']])
Z(z[29])
Z([[2,'=='],[[7],[3,'rankType']],[1,'CPC']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_27=true;
var x=['./cta/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_27_1()
var e8I=_n('view')
_rz(z,e8I,'class',0,e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',1,e,s,gg)
var fCJ=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cDJ=_mz(z,'picker',['bindchange',4,'range',1,'rangeKey',2],[],e,s,gg)
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,7,e,s,gg)){hEJ.wxVkey=1
}
hEJ.wxXCkey=1
_(fCJ,cDJ)
_(oBJ,fCJ)
var oFJ=_mz(z,'picker',['bindchange',8,'range',1,'rangeKey',2],[],e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,11,e,s,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
_(oBJ,oFJ)
_(e8I,oBJ)
var oHJ=_n('view')
_rz(z,oHJ,'class',12,e,s,gg)
var lIJ=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var aJJ=_mz(z,'picker',['bindchange',15,'range',1,'rangeKey',2],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,18,e,s,gg)){tKJ.wxVkey=1
}
tKJ.wxXCkey=1
_(lIJ,aJJ)
_(oHJ,lIJ)
var eLJ=_n('view')
_rz(z,eLJ,'class',19,e,s,gg)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,20,e,s,gg)){bMJ.wxVkey=1
var oNJ=_mz(z,'picker',['bindchange',21,'range',1,'rangeKey',2],[],e,s,gg)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,24,e,s,gg)){xOJ.wxVkey=1
}
xOJ.wxXCkey=1
_(bMJ,oNJ)
}
else{bMJ.wxVkey=2
var oPJ=_mz(z,'picker',['bindchange',25,'range',1,'rangeKey',2],[],e,s,gg)
var fQJ=_v()
_(oPJ,fQJ)
if(_oz(z,28,e,s,gg)){fQJ.wxVkey=1
}
fQJ.wxXCkey=1
_(bMJ,oPJ)
}
bMJ.wxXCkey=1
_(oHJ,eLJ)
_(e8I,oHJ)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,29,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
if(_oz(z,30,e,s,gg)){o0I.wxVkey=1
}
var xAJ=_v()
_(e8I,xAJ)
if(_oz(z,31,e,s,gg)){xAJ.wxVkey=1
}
b9I.wxXCkey=1
o0I.wxXCkey=1
xAJ.wxXCkey=1
_(r,e8I)
var a6I=_v()
_(r,a6I)
if(_oz(z,32,e,s,gg)){a6I.wxVkey=1
}
var t7I=_v()
_(r,t7I)
if(_oz(z,33,e,s,gg)){t7I.wxVkey=1
}
a6I.wxXCkey=1
t7I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['cta/pages/index/index.wxml'] = [$gwx8_XC_27, './cta/pages/index/index.wxml'];else __wxAppCode__['cta/pages/index/index.wxml'] = $gwx8_XC_27( './cta/pages/index/index.wxml' );
	;__wxRoute = "cta/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="cta/pages/index/index.js";define("cta/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),r=require("../../../utils/util"),i=getApp(),n=function(e,a,t){console.log("pageUtil");var r=e.data.currentList,i=1,n=!0;1===e.data.current&&(r=[]);var s=a;if("{}"!=JSON.stringify(t.data.data)&&(t.data.data.current===t.data.data.pages?(n=!1,i=t.data.data.current):t.data.data.current<t.data.data.pages&&(n=!0,i=t.data.data.current+1)),"[]"!=JSON.stringify(s))for(var o=0;o<s.length;o++)for(var c=0;c<r.length;c++)if(s[o].id===r[c].id){r.splice(c,1);break}r=r.concat(s),e.data.hasMoreData=n,e.setData({currents:t.data.data.current,hasMoreData:n,current:i,currentList:r})};Page({data:(e={timer:null,items:[{title:"暂无消息"}],notice:"",rankType:"CTJ",rankItem:"A-1600",arrayItemCtjIndex:-1,arrayItemCtj:["A-2000","A-1600","A-1500","A-1200","A-1000","A-900","B-800","B-600","B-500","C-400","C-200","C-100","G-1600","G-1200","G-800","G-400"],currentList:[],jfpm1:!1,jfpm2:!0,jfpm3:!0,hasMoreData:!1,message:[]},t(e,"currentList",[]),t(e,"current",1),t(e,"flag",0),t(e,"text",""),t(e,"lastX",0),t(e,"lastY",0),t(e,"indexType",0),t(e,"itemType_array",[{id:1,value:"1",name:"男子组"},{id:2,value:"2",name:"女子组"}]),t(e,"indexCPCGroup",0),t(e,"cpcGroup_array",[{id:1,value:"男单",name:"男单"},{id:2,value:"女单",name:"女单"},{id:3,value:"男双",name:"男双"},{id:4,value:"女双",name:"女双"}]),t(e,"cpcTeamGroup_array",[{id:1,value:"CPC-T团体赛",name:"CPC-T团体赛"},{id:2,value:"高校团体",name:"高校团体"},{id:3,value:"青少年团体",name:"青少年团体"}]),t(e,"indexUType",0),t(e,"uType_array",[{id:1,value:"U18",name:"U18"},{id:1,value:"U16",name:"U16"},{id:1,value:"U14",name:"U14"},{id:1,value:"U12",name:"U12"},{id:1,value:"U10",name:"U10"}]),t(e,"indexCPCType",0),t(e,"cpcType_array",[{id:1,value:"成人组",name:"成人组"},{id:2,value:"青少年组",name:"青少年组"},{id:3,value:"团体组",name:"团体组"}]),t(e,"region",[]),t(e,"customItem","全部"),t(e,"year",""),t(e,"playerName",""),t(e,"playerAge",""),t(e,"tournamentName",""),t(e,"groupType","1"),t(e,"itemGroup","男单"),t(e,"level",""),t(e,"province",""),t(e,"city",""),t(e,"uType","U18"),t(e,"itemType","成人组"),t(e,"latestTime",""),e),autoChangeX:function(){var e=this,a=0,t=this.data.items;this.setData({notice:t[0].title}),a++;var r=setInterval((function(){a===t.length-1?(t[a]&&e.setData({notice:t[a].title}),a=0):(t[a]&&e.setData({notice:t[a].title}),a++)}),3e3);this.setData({timer:r})},switchRankType:function(e){var a=e.currentTarget.dataset.rankType;if("CPT"!=a)this.setData({rankType:a}),this.reset(),this.getList(),wx.createSelectorQuery().select("#jfpm").boundingClientRect((function(e){console.log(e.top),wx.pageScrollTo({scrollTop:e.top,duration:0})})).exec();else{r.gotoLink("https://system.tennisplus.com.cn/system/#/share/rankingPoints?vendorId=CPT","WEB","积分榜","CPT")}},switchRankItem:function(e){var a=e.currentTarget.dataset.rankItem;this.setData({rankItem:a}),this.getList(),this.setData({hasMoreData:!0,current:1,currentList:[]})},clickButton:function(e){var a=e.currentTarget.dataset.btnId,t="";"CTJ"==a?t="/pages/partnerHomepage/partnerHomepage?id=CTJ&type=cta":"CTL"==a?t="/pages/partnerHomepage/partnerHomepage?id=CTL&type=cta":"CPT"==a?t="/pages/partnerHomepage/partnerHomepage?id=CPT&type=cta":"CTAP"==a?t="/pages/partnerHomepage/partnerHomepage?id=CTAP&type=cta":"ITF"==a?t="/pages/partnerHomepage/partnerHomepage?id=ITF&type=cta":"ZQX"==a?t="/pages/partnerHomepage/partnerHomepage?id=CTJZQX&type=cta":"TJRH"==a?t="/pages/partnerHomepage/partnerHomepage?id=TJRH&type=cta":"MINI"==a?t="../miniTennis/miniTennis":"COMMUNITY"==a&&(t="/pages/partnerHomepage/partnerHomepage?id=COMMUNITY&type=cta"),wx.navigateTo({url:t})},gotoTrain:function(){wx.navigateTo({url:"../train/train"})},gotoMemberShip:function(){wx.navigateTo({url:"../membership/membership"})},gotoMemberVerify:function(){wx.navigateTo({url:"/memberVerify/pages/index/index"})},getPhoneNumber:function(e){var a=wx.getSystemInfoSync().SDKVersion;r.compareVersion(a,"2.19.2")>=0?e.detail.code&&wx.navigateTo({url:"/memberVerify/pages/index/index?code="+e.detail.code}):(wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),console.log(e.detail.code))},onLoad:function(e){var a=this,t=e.brand;console.log("brand =",t);var n="CTA"==t?"CTJ":t,s=this.data.rankItem;"CTJ"!=n||s||(s="A-1600"),this.setData({rankType:n,rankItem:s}),this.setData({brand:t}),this.autoChangeX(),this.getList(),r.requestGet(i.globalData.url+"tp-base/api/ctagraderanking/getLatestDate?rand="+Math.random(),{},(function(e){200==e.data.code&&a.setData({latestTime:e.data.data})}))},onReady:function(){},onShow:function(){},onHide:function(){null!=this.data.timer&&clearInterval(this.data.timer)},onUnload:function(){null!=this.data.timer&&clearInterval(this.data.timer)},onPullDownRefresh:function(){console.log("下拉。。。"),this.setData({current:1,currentList:[]}),this.getList(),wx.stopPullDownRefresh()},onReachBottom:function(){this.data.hasMoreData&&(console.log("onReachBottom hasMoreData ="+this.data.hasMoreData),this.getList(),console.log("onReachBottom hasMoreData ="+this.data.hasMoreData))},onShareAppMessage:function(){},searchPage:function(e){this.setData({current:1,currentList:[]}),this.getList()},getList:function(){var e=this;if("CTJ"==this.data.rankType){var t=this.data.playerName,s=this.data.tournamentName,o=this.data.playerAge,c=this.data.year,l=this.data.groupType,p=this.data.level,u=this.data.uType,d=this.data.province,g=this.data.city,h="";"1"===l?h="男":"2"===l&&(h="女");var m={name:t,matchName:s,age:o,pointYear:c,itemLevel:p,itemType:u,province:"全部"==d?"":d,city:"全部"==g?"":g};h&&(m.sex=h);var y;y=a({size:10,current:this.data.current},m);var T=i.globalData.url+"tp-base/api/ctagraderanking/page?rand="+Math.random();r.requestGet(T,y,(function(a){n(e,a.data.data.records,a)}))}else if("CPC"==this.data.rankType){var v,C=this.data.playerName,f=this.data.year,D=this.data.itemGroup,P=this.data.itemType,x=this.data.province,I=this.data.city,b={name:C,pointYear:f,itemType:P,itemGroup:D,province:"全部"==x?"":x,city:"全部"==I?"":I};v=a({size:10,current:this.data.current},b);T=i.globalData.url+"tp-base/api/cpcpointranking/page?rand="+Math.random();r.requestGet(T,v,(function(a){n(e,a.data.data.records,a)}))}},bindPickerChangeType:function(e){var a=e.detail.value,t=this.data.itemType_array[a].value;this.setData({currentList:[],current:1,indexType:e.detail.value,groupType:t}),this.searchPage()},bindPickerChangeCPCType:function(e){var a=e.detail.value,t=this.data.cpcType_array[a].value,r="";r="团体组"==t?"CPC-T团体赛":"男单",this.setData({currentList:[],current:1,indexCPCType:e.detail.value,itemType:t,itemGroup:r,indexCPCGroup:0}),this.searchPage()},bindPickerChangeUType:function(e){var a=e.detail.value,t=this.data.uType_array[a].value;this.setData({currentList:[],current:1,indexUType:e.detail.value,uType:t}),this.searchPage()},bindPickerChangeCPCGroup:function(e){var a=e.detail.value;console.log("index",a);var t="团体组"==this.data.cpcType_array[this.data.indexCPCType].name?this.data.cpcTeamGroup_array[a].value:this.data.cpcGroup_array[a].value;console.log("itemGroup",t),this.setData({currentList:[],current:1,indexCPCGroup:e.detail.value,itemGroup:t}),this.searchPage()},bindRegionChange:function(e){console.log("picker发送选择改变，携带值为",e.detail.value);var a=e.detail.value[0],t=e.detail.value[1],r=t,i=a+""+t;try{i.length>9&&t.length>2&&(t=t.substring(0,2)+"..")}catch(e){t=r,console.log("provice city error")}this.setData({currentList:[],current:1,region:[a,t],province:a,city:r}),this.searchPage()},bindchange:function(e){this.setData({currentList:[],current:1,year:e.detail.value}),this.searchPage()},bindPickerChangeLevel:function(e){var a=e.detail.value;console.log(a),this.setData({arrayItemCtjIndex:e.detail.value,level:this.data.arrayItemCtj[a]})},reset:function(e){this.setData({current:1,currentList:[],arrayItemCtjIndex:-1,groupType:"1",indexType:0,indexUType:0,uType:"U18",region:[],province:"",city:"",year:"",playerName:"",playerAge:"",tournamentName:""})},getInputValue:function(e){console.log("getInputValue...."),console.log(e);var a=e.currentTarget.dataset.id;console.log("id is "+a),"playerName"==a&&this.setData({playerName:e.detail.value}),"playerAge"==a&&this.setData({playerAge:e.detail.value}),"tournamentName"==a&&this.setData({tournamentName:e.detail.value}),console.log(this.data.playerName+","+this.data.playerAge+","+this.data.tournamentName)},TimeID:-1,searchs:function(e){var a=this,t=e.currentTarget.dataset.id;console.log("id is "+t),"playerName"==t&&this.setData({playerName:e.detail.value}),"playerAge"==t&&this.setData({playerAge:e.detail.value}),clearTimeout(this.TimeID),this.TimeID=setTimeout((function(){a.searchPage()}),500)},jumpCharViewBtnAction:function(e){var a=e.currentTarget.dataset.type,t=e.currentTarget.dataset.playerid,r=e.currentTarget.dataset.playerName;if(1==a){console.log("playerName=",r);var i=e.currentTarget.dataset.itemtype;wx.navigateTo({url:"/statistics/pages/chartView/chartView?type="+a+"&itemType="+i+"&playerId="+t+"&playerName="+r})}else wx.navigateTo({url:"/statistics/pages/chartView/chartView?type="+a+"&playerId="+t+"&playerName="+r})}});
},{isPage:true,isComponent:true,currentFile:'cta/pages/index/index.js'});require("cta/pages/index/index.js");