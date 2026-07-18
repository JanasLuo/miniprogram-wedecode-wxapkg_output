var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/components/freebie/comp',{"component":true,"usingComponents":{"comp":"./comp"},"custom-wrapper":"./custom-wrapper","__warning__":"invalid page.json [\"custom-wrapper\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/components/freebie/custom-wrapper',{"component":true,"usingComponents":{"comp":"./comp","custom-wrapper":"./custom-wrapper"}});__wxCodeSpace__.addComponentStaticConfig('pages/components/freebie/pages/index/index',{"styleIsolation":"shared","navigationBarTitleText":"选择赠品","usingComponents":{"custom-wrapper":"../../custom-wrapper","comp":"../../comp"},"__warning__":"invalid page.json [\"styleIsolation\"]"});__wxCodeSpace__.addTemplateDependencies("pages/components/freebie/comp",["pages/components/freebie/base"]);__wxCodeSpace__.addTemplateDependencies("pages/components/freebie/custom-wrapper",["pages/components/freebie/base"]);__wxCodeSpace__.addTemplateDependencies("pages/components/freebie/pages/index/index",["pages/components/freebie/base"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx85 || [];
function gz$gwx85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx85_1)return __WXML_GLOBAL__.ops_cached.$gwx85_1
__WXML_GLOBAL__.ops_cached.$gwx85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'taro_tmpl'])
Z([[6],[[7],[3,'root']],[3,'cn']])
Z([3,'sid'])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[1,'']]])
Z([3,'tmpl_0_container'])
Z([3,'tmpl_0_0'])
Z([[6],[[7],[3,'i']],[3,'p0']])
Z([3,'eh'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[6],[[7],[3,'i']],[3,'cl']])
Z([[6],[[7],[3,'i']],[3,'sid']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[1,'none']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p2']]],[1,50]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p3']]],[1,400]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p4']]],[[2,'!'],[1,1]]]])
Z([[2,'||'],[[6],[[7],[3,'i']],[3,'uid']],[[6],[[7],[3,'i']],[3,'sid']]])
Z([[6],[[7],[3,'i']],[3,'st']])
Z([[6],[[7],[3,'i']],[3,'cn']])
Z(z[2])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[[7],[3,'l']]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'e']],[[5],[[2,'+'],[[7],[3,'cid']],[1,1]]]])
Z([3,'tmpl_0_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p0']]],[[2,'!'],[1,1]]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[[2,'!'],[1,1]]]])
Z([[6],[[7],[3,'i']],[3,'p2']])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p3']]],[1,false]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_13'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[6],[[7],[3,'i']],[3,'p1']])
Z(z[17])
Z(z[18])
Z(z[75])
Z([[6],[[7],[3,'i']],[3,'p3']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p4']]],[1,'button-hover']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p5']]],[1,20]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p6']]],[1,70]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p7']]],[[2,'!'],[1,1]]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p8']]],[[7],[3,'en']]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p9']]],[[2,'!'],[1,1]]]])
Z([[6],[[7],[3,'i']],[3,'p10']])
Z([[6],[[7],[3,'i']],[3,'p11']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p12']]],[[2,'!'],[1,1]]]])
Z([[6],[[7],[3,'i']],[3,'p13']])
Z([[6],[[7],[3,'i']],[3,'p14']])
Z([[6],[[7],[3,'i']],[3,'p15']])
Z([[6],[[7],[3,'i']],[3,'p16']])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p17']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p18']]],[1,'default']]])
Z(z[24])
Z([[6],[[7],[3,'i']],[3,'p19']])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[1,true]]])
Z(z[17])
Z(z[18])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p2']]],[[2,'!'],[1,1]]]])
Z(z[77])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p4']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p5']]],[1,false]]])
Z(z[23])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p6']]],[1,50]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p7']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p8']]],[1,'#FFF']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p9']]],[1,'black']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p10']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p11']]],[1,45]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p12']]],[1,false]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p13']]],[1,false]]])
Z(z[113])
Z(z[114])
Z(z[115])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p17']]],[[2,'!'],[1,1]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p18']]],[[2,'!'],[1,1]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p19']]],[[2,'!'],[1,1]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p20']]],[1,true]]])
Z(z[24])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p21']]],[1,50]]])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_3'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_5'])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[23])
Z(z[72])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p1']]],[1,'scaleToFill']]])
Z([[12],[[6],[[7],[3,'xs']],[3,'b']],[[5],[[5],[[6],[[7],[3,'i']],[3,'p2']]],[1,false]]])
Z(z[101])
Z(z[24])
Z(z[151])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_0_8'])
Z([3,'tmpl_0_custom-wrapper'])
Z(z[18])
Z([[7],[3,'i']])
Z(z[23])
Z([[7],[3,'l']])
Z(z[4])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,0]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,0]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_1_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[146])
Z(z[17])
Z(z[18])
Z(z[149])
Z(z[77])
Z(z[151])
Z(z[152])
Z(z[23])
Z(z[154])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z(z[161])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[24])
Z(z[170])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_1_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_1_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,1]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,1]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_2_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[146])
Z(z[17])
Z(z[18])
Z(z[149])
Z(z[77])
Z(z[151])
Z(z[152])
Z(z[23])
Z(z[154])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z(z[161])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[24])
Z(z[170])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_2_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_2_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,2]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,2]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_3_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_47'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[146])
Z(z[17])
Z(z[18])
Z(z[149])
Z(z[77])
Z(z[151])
Z(z[152])
Z(z[23])
Z(z[154])
Z(z[155])
Z(z[156])
Z(z[157])
Z(z[158])
Z(z[159])
Z(z[160])
Z(z[161])
Z(z[113])
Z(z[114])
Z(z[115])
Z(z[165])
Z(z[166])
Z(z[167])
Z(z[168])
Z(z[24])
Z(z[170])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_3_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_3_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,3]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,3]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_4_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_4_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_4_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,4]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,4]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_5_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_2'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_5_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_5_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,5]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,5]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_6_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_6_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_6_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,6]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,6]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_7_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_7_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_7_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,7]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,7]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_8_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_8_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_8_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,8]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,8]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_9_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_9_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_9_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,9]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,9]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_10_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_10_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_10_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,10]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,10]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_11_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_11_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_11_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,11]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,11]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_12_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_12_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_12_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,12]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,12]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_13_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_13_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_13_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,13]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,13]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_14_0'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_4'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_1'])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_7'])
Z(z[6])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_6'])
Z(z[7])
Z(z[17])
Z(z[18])
Z(z[72])
Z(z[23])
Z(z[74])
Z(z[75])
Z(z[24])
Z(z[77])
Z(z[25])
Z(z[2])
Z(z[27])
Z(z[28])
Z([3,'tmpl_14_custom-wrapper'])
Z(z[18])
Z(z[205])
Z(z[23])
Z(z[207])
Z([3,'tmpl_14_container'])
Z([[9],[[9],[[8],'i',[[7],[3,'i']]],[[8],'cid',[1,14]]],[[8],'l',[[12],[[6],[[7],[3,'xs']],[3,'f']],[[5],[[5],[[7],[3,'l']]],[[6],[[7],[3,'i']],[3,'nn']]]]]])
Z([[12],[[6],[[7],[3,'xs']],[3,'a']],[[5],[[5],[[5],[1,14]],[[6],[[7],[3,'i']],[3,'nn']]],[[7],[3,'l']]]])
Z([3,'tmpl_15_container'])
Z([[2,'==='],[[6],[[7],[3,'i']],[3,'nn']],[1,'#text']])
Z([[8],'i',[[7],[3,'i']]])
Z([3,'tmpl_0_#text'])
Z(z[205])
Z(z[207])
})(__WXML_GLOBAL__.ops_cached.$gwx85_1);return __WXML_GLOBAL__.ops_cached.$gwx85_1
}
__WXML_GLOBAL__.ops_set.$gwx85=z;
__WXML_GLOBAL__.ops_init.$gwx85=true;
var nv_require=function(){var nnm={"p_./pages/components/freebie/utils.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/components/freebie/base.wxml']={};
f_['./pages/components/freebie/base.wxml']['xs'] =f_['./pages/components/freebie/utils.wxs'] || nv_require("p_./pages/components/freebie/utils.wxs");
f_['./pages/components/freebie/base.wxml']['xs']();

f_['./pages/components/freebie/utils.wxs'] = nv_require("p_./pages/components/freebie/utils.wxs");
function np_0(){var nv_module={nv_exports:{}};nv_module.nv_exports = ({nv_a:(function (nv_l,nv_n,nv_s){var nv_a = ["7","0","19","4","1","12","6","2","50","51","26","21","47","52","53","custom-wrapper"];var nv_b = ["2","50","51","26","21","47","52","53"];if (nv_a.nv_indexOf(nv_n) === -1){nv_l = 0};if (nv_b.nv_indexOf(nv_n) > -1){var nv_u = nv_s.nv_split(',');var nv_depth = 0;for(var nv_i = 0;nv_i < nv_u.nv_length;nv_i++){if (nv_u[((nt_0=(nv_i),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] === nv_n)nv_depth++;};nv_l = nv_depth};return('tmpl_' + nv_l + '_' + nv_n)}),nv_b:(function (nv_a,nv_b){return(nv_a === undefined ? nv_b:nv_a)}),nv_c:(function (nv_i,nv_prefix){var nv_s = nv_i.nv_focus !== undefined ? 'focus':'blur';return(nv_prefix + nv_i.nv_nn + '_' + nv_s)}),nv_d:(function (nv_i,nv_v){return(nv_i === undefined ? nv_v:nv_i)}),nv_e:(function (nv_n){return('tmpl_' + nv_n + '_container')}),nv_f:(function (nv_l,nv_n){var nv_b = ["2","50","51","26","21","47","52","53"];if (nv_b.nv_indexOf(nv_n) > -1){if (nv_l)nv_l += ',';;nv_l += nv_n};return(nv_l)}),});return nv_module.nv_exports;}

var x=['./pages/components/freebie/base.wxml'];d_[x[0]]={}
d_[x[0]]["taro_tmpl"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':taro_tmpl'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,4,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,3,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],4,18)
return cF
}
oB.wxXCkey=2
_2z(z,1,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',6,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,28,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,27,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],11,20)
return hG
}
xC.wxXCkey=2
_2z(z,25,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,33,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,32,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],19,20)
return cF
}
oB.wxXCkey=2
_2z(z,30,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,38,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,37,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],27,20)
return cF
}
oB.wxXCkey=2
_2z(z,35,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',40,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,62,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,61,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],35,20)
return hG
}
xC.wxXCkey=2
_2z(z,59,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_2"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,67,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,66,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],43,20)
return cF
}
oB.wxXCkey=2
_2z(z,64,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',69,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,81,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,80,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],51,20)
return hG
}
xC.wxXCkey=2
_2z(z,78,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_13"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_13'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'button',['appParameter',83,'bindchooseavatar',1,'bindcontact',2,'binderror',3,'bindgetphonenumber',4,'bindgetuserinfo',5,'bindlaunchapp',6,'bindlongpress',7,'bindopensetting',8,'bindtap',9,'bindtouchcancel',10,'bindtouchend',11,'bindtouchmove',12,'bindtouchstart',13,'businessId',14,'class',15,'data-sid',16,'disabled',17,'formType',18,'hoverClass',19,'hoverStartTime',20,'hoverStayTime',21,'hoverStopPropagation',22,'id',23,'lang',24,'loading',25,'name',26,'openType',27,'plain',28,'sendMessageImg',29,'sendMessagePath',30,'sendMessageTitle',31,'sessionFrom',32,'showMessageCard',33,'size',34,'style',35,'type',36],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,123,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,122,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],59,20)
return hG
}
xC.wxXCkey=2
_2z(z,120,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_47"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',125,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,174,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,173,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],67,20)
return hG
}
xC.wxXCkey=2
_2z(z,171,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_3"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_3'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,179,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,178,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],75,20)
return cF
}
oB.wxXCkey=2
_2z(z,176,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_5"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_5'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['binderror',181,'bindload',1,'bindlongpress',2,'bindtap',3,'bindtouchcancel',4,'bindtouchend',5,'bindtouchmove',6,'bindtouchstart',7,'class',8,'data-sid',9,'id',10,'lazyLoad',11,'mode',12,'showMenuByLongpress',13,'src',14,'style',15,'webp',16],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,201,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,200,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],83,20)
return hG
}
xC.wxXCkey=2
_2z(z,198,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_8"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_8'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',204,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_0_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_0_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,210,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,209,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],98,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',212,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,234,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,233,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],104,20)
return hG
}
xC.wxXCkey=2
_2z(z,231,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,239,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,238,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],112,20)
return cF
}
oB.wxXCkey=2
_2z(z,236,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,244,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,243,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],120,20)
return cF
}
oB.wxXCkey=2
_2z(z,241,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',246,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,268,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,267,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],128,20)
return hG
}
xC.wxXCkey=2
_2z(z,265,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_2"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,273,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,272,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],136,20)
return cF
}
oB.wxXCkey=2
_2z(z,270,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',275,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,287,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,286,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],144,20)
return hG
}
xC.wxXCkey=2
_2z(z,284,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_47"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',289,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,338,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,337,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],152,20)
return hG
}
xC.wxXCkey=2
_2z(z,335,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',340,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_1_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_1_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,346,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,345,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],163,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',348,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,370,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,369,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],169,20)
return hG
}
xC.wxXCkey=2
_2z(z,367,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,375,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,374,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],177,20)
return cF
}
oB.wxXCkey=2
_2z(z,372,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,380,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,379,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],185,20)
return cF
}
oB.wxXCkey=2
_2z(z,377,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',382,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,404,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,403,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],193,20)
return hG
}
xC.wxXCkey=2
_2z(z,401,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_2"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,409,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,408,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],201,20)
return cF
}
oB.wxXCkey=2
_2z(z,406,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',411,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,423,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,422,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],209,20)
return hG
}
xC.wxXCkey=2
_2z(z,420,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_47"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',425,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,474,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,473,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],217,20)
return hG
}
xC.wxXCkey=2
_2z(z,471,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',476,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_2_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_2_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,482,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,481,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],228,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',484,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,506,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,505,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],234,20)
return hG
}
xC.wxXCkey=2
_2z(z,503,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,511,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,510,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],242,20)
return cF
}
oB.wxXCkey=2
_2z(z,508,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,516,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,515,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],250,20)
return cF
}
oB.wxXCkey=2
_2z(z,513,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',518,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,540,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,539,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],258,20)
return hG
}
xC.wxXCkey=2
_2z(z,537,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_2"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,545,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,544,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],266,20)
return cF
}
oB.wxXCkey=2
_2z(z,542,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',547,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,559,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,558,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],274,20)
return hG
}
xC.wxXCkey=2
_2z(z,556,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_47"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_47'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['animation',561,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'binddragend',4,'binddragging',5,'binddragstart',6,'bindlongpress',7,'bindrefresherabort',8,'bindrefresherpulling',9,'bindrefresherrefresh',10,'bindrefresherrestore',11,'bindscroll',12,'bindscrolltolower',13,'bindscrolltoupper',14,'bindtap',15,'bindtouchcancel',16,'bindtouchend',17,'bindtouchmove',18,'bindtouchstart',19,'bindtransitionend',20,'bounces',21,'class',22,'data-sid',23,'enableBackToTop',24,'enableFlex',25,'enhanced',26,'fastDeceleration',27,'id',28,'lowerThreshold',29,'pagingEnabled',30,'refresherBackground',31,'refresherDefaultStyle',32,'refresherEnabled',33,'refresherThreshold',34,'refresherTriggered',35,'scrollAnchoring',36,'scrollIntoView',37,'scrollLeft',38,'scrollTop',39,'scrollWithAnimation',40,'scrollX',41,'scrollY',42,'showScrollbar',43,'style',44,'upperThreshold',45],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,610,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,609,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],282,20)
return hG
}
xC.wxXCkey=2
_2z(z,607,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',612,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_3_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_3_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,618,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,617,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],293,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',620,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,642,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,641,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],299,20)
return hG
}
xC.wxXCkey=2
_2z(z,639,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,647,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,646,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],307,20)
return cF
}
oB.wxXCkey=2
_2z(z,644,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,652,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,651,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],315,20)
return cF
}
oB.wxXCkey=2
_2z(z,649,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',654,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,676,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,675,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],323,20)
return hG
}
xC.wxXCkey=2
_2z(z,673,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_2"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,681,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,680,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],331,20)
return cF
}
oB.wxXCkey=2
_2z(z,678,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',683,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,695,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,694,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],339,20)
return hG
}
xC.wxXCkey=2
_2z(z,692,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',697,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_4_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_4_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,703,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,702,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],350,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',705,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,727,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,726,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],356,20)
return hG
}
xC.wxXCkey=2
_2z(z,724,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,732,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,731,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],364,20)
return cF
}
oB.wxXCkey=2
_2z(z,729,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,737,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,736,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],372,20)
return cF
}
oB.wxXCkey=2
_2z(z,734,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',739,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,761,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,760,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],380,20)
return hG
}
xC.wxXCkey=2
_2z(z,758,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_2"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_2'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,766,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,765,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],388,20)
return cF
}
oB.wxXCkey=2
_2z(z,763,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',768,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,780,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,779,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],396,20)
return hG
}
xC.wxXCkey=2
_2z(z,777,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',782,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_5_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_5_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,788,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,787,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],407,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',790,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,812,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,811,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],413,20)
return hG
}
xC.wxXCkey=2
_2z(z,809,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,817,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,816,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],421,20)
return cF
}
oB.wxXCkey=2
_2z(z,814,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,822,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,821,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],429,20)
return cF
}
oB.wxXCkey=2
_2z(z,819,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',824,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,846,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,845,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],437,20)
return hG
}
xC.wxXCkey=2
_2z(z,843,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',848,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,860,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,859,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],445,20)
return hG
}
xC.wxXCkey=2
_2z(z,857,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',862,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_6_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_6_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,868,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,867,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],456,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',870,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,892,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,891,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],462,20)
return hG
}
xC.wxXCkey=2
_2z(z,889,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,897,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,896,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],470,20)
return cF
}
oB.wxXCkey=2
_2z(z,894,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,902,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,901,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],478,20)
return cF
}
oB.wxXCkey=2
_2z(z,899,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',904,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,926,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,925,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],486,20)
return hG
}
xC.wxXCkey=2
_2z(z,923,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',928,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,940,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,939,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],494,20)
return hG
}
xC.wxXCkey=2
_2z(z,937,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',942,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_7_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_7_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,948,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,947,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],505,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',950,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,972,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,971,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],511,20)
return hG
}
xC.wxXCkey=2
_2z(z,969,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,977,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,976,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],519,20)
return cF
}
oB.wxXCkey=2
_2z(z,974,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,982,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,981,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],527,20)
return cF
}
oB.wxXCkey=2
_2z(z,979,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',984,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1006,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1005,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],535,20)
return hG
}
xC.wxXCkey=2
_2z(z,1003,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1008,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1020,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1019,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],543,20)
return hG
}
xC.wxXCkey=2
_2z(z,1017,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1022,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_8_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_8_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1028,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1027,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],554,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1030,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1052,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1051,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],560,20)
return hG
}
xC.wxXCkey=2
_2z(z,1049,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1057,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1056,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],568,20)
return cF
}
oB.wxXCkey=2
_2z(z,1054,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1062,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1061,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],576,20)
return cF
}
oB.wxXCkey=2
_2z(z,1059,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1064,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1086,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1085,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],584,20)
return hG
}
xC.wxXCkey=2
_2z(z,1083,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1088,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1100,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1099,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],592,20)
return hG
}
xC.wxXCkey=2
_2z(z,1097,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1102,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_9_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_9_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1108,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1107,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],603,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1110,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1132,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1131,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],609,20)
return hG
}
xC.wxXCkey=2
_2z(z,1129,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1137,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1136,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],617,20)
return cF
}
oB.wxXCkey=2
_2z(z,1134,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1142,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1141,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],625,20)
return cF
}
oB.wxXCkey=2
_2z(z,1139,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1144,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1166,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1165,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],633,20)
return hG
}
xC.wxXCkey=2
_2z(z,1163,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1168,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1180,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1179,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],641,20)
return hG
}
xC.wxXCkey=2
_2z(z,1177,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1182,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_10_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_10_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1188,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1187,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],652,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1190,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1212,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1211,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],658,20)
return hG
}
xC.wxXCkey=2
_2z(z,1209,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1217,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1216,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],666,20)
return cF
}
oB.wxXCkey=2
_2z(z,1214,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1222,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1221,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],674,20)
return cF
}
oB.wxXCkey=2
_2z(z,1219,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1224,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1246,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1245,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],682,20)
return hG
}
xC.wxXCkey=2
_2z(z,1243,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1248,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1260,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1259,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],690,20)
return hG
}
xC.wxXCkey=2
_2z(z,1257,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1262,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_11_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_11_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1268,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1267,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],701,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1270,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1292,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1291,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],707,20)
return hG
}
xC.wxXCkey=2
_2z(z,1289,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1297,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1296,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],715,20)
return cF
}
oB.wxXCkey=2
_2z(z,1294,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1302,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1301,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],723,20)
return cF
}
oB.wxXCkey=2
_2z(z,1299,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1304,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1326,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1325,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],731,20)
return hG
}
xC.wxXCkey=2
_2z(z,1323,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1328,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1340,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1339,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],739,20)
return hG
}
xC.wxXCkey=2
_2z(z,1337,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1342,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_12_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_12_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1348,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1347,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],750,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1350,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1372,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1371,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],756,20)
return hG
}
xC.wxXCkey=2
_2z(z,1369,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1377,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1376,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],764,20)
return cF
}
oB.wxXCkey=2
_2z(z,1374,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1382,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1381,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],772,20)
return cF
}
oB.wxXCkey=2
_2z(z,1379,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1384,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1406,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1405,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],780,20)
return hG
}
xC.wxXCkey=2
_2z(z,1403,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1408,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1420,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1419,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],788,20)
return hG
}
xC.wxXCkey=2
_2z(z,1417,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1422,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_13_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_13_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1428,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1427,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],799,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_0"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_0'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1430,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchstart',8,'bindtransitionend',9,'catchtouchmove',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1452,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1451,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],805,20)
return hG
}
xC.wxXCkey=2
_2z(z,1449,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_4"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_4'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1457,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1456,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],813,20)
return cF
}
oB.wxXCkey=2
_2z(z,1454,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_1"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_1'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,1462,fE,oD,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,1461,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],821,20)
return cF
}
oB.wxXCkey=2
_2z(z,1459,xC,e,s,gg,oB,'item','index','sid')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_7"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_7'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['animation',1464,'bindanimationend',1,'bindanimationiteration',2,'bindanimationstart',3,'bindlongpress',4,'bindtap',5,'bindtouchcancel',6,'bindtouchend',7,'bindtouchmove',8,'bindtouchstart',9,'bindtransitionend',10,'class',11,'data-sid',12,'hoverClass',13,'hoverStartTime',14,'hoverStayTime',15,'hoverStopPropagation',16,'id',17,'style',18],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1486,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1485,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],829,20)
return hG
}
xC.wxXCkey=2
_2z(z,1483,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_6"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_6'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'text',['bindtap',1488,'class',1,'data-sid',2,'decode',3,'id',4,'selectable',5,'space',6,'style',7,'userSelect',8],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,1500,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1499,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],837,20)
return hG
}
xC.wxXCkey=2
_2z(z,1497,oD,e,s,gg,xC,'item','index','sid')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_custom-wrapper"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_custom-wrapper'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'custom-wrapper',['data-sid',1502,'i',1,'id',2,'l',3],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_14_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_14_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,1508,e,s,gg)
var oD=_gd(x[0],xC,e_,d_)
if(oD){
var fE=_1z(z,1507,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[0],848,16)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["tmpl_15_container"]=function(e,s,r,gg){
var z=gz$gwx85_1()
var b=x[0]+':tmpl_15_container'
r.wxVkey=b
gg.f=$gdc(f_["./pages/components/freebie/base.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1510,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,1512,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,1511,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],853,18)
}
else{oB.wxVkey=2
var hG=_mz(z,'comp',['i',1513,'l',1],[],e,s,gg)
_(oB,hG)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx85_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/components/freebie/base.wxml'] = [$gwx85, './pages/components/freebie/base.wxml'];else __wxAppCode__['pages/components/freebie/base.wxml'] = $gwx85( './pages/components/freebie/base.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/components/freebie/runtime.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";!function(){function r(t){var o=e[t];if(void 0!==o)return o.exports;var u=e[t]={exports:{}};return n[t](u,u.exports,r),u.exports}var n={},e={};r.m=n,function(){var n=[];r.O=function(e,t,o,u){if(!t){var i=1/0;for(l=0;l<n.length;l++){t=n[l][0],o=n[l][1],u=n[l][2];for(var f=!0,a=0;a<t.length;a++)(!1&u||i>=u)&&Object.keys(r.O).every(function(n){return r.O[n](t[a])})?t.splice(a--,1):(f=!1,u<i&&(i=u));if(f){n.splice(l--,1);var c=o();void 0!==c&&(e=c)}}return e}u=u||0;for(var l=n.length;l>0&&n[l-1][2]>u;l--)n[l]=n[l-1];n[l]=[t,o,u]}}(),r.n=function(n){var e=n&&n.__esModule?function(){return n.default}:function(){return n};return r.d(e,{a:e}),e},r.d=function(n,e){for(var t in e)r.o(e,t)&&!r.o(n,t)&&Object.defineProperty(n,t,{enumerable:!0,get:e[t]})},r.o=function(r,n){return Object.prototype.hasOwnProperty.call(r,n)},function(){var n={121:0};r.O.j=function(r){return 0===n[r]};var e=function(e,t){var o,u,i=t[0],f=t[1],a=t[2],c=0;if(i.some(function(r){return 0!==n[r]})){for(o in f)r.o(f,o)&&(r.m[o]=f[o]);if(a)var l=a(r)}for(e&&e(t);c<i.length;c++)u=i[c],r.o(n,u)&&n[u]&&n[u][0](),n[u]=0;return r.O(l)},t=wx.freebieJsonpTemplate=wx.freebieJsonpTemplate||[];t.forEach(e.bind(null,0)),t.push=e.bind(null,t.push.bind(t))}()}();
},{isPage:false,isComponent:false,currentFile:'pages/components/freebie/runtime.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/components/freebie/taro.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.freebieJsonpTemplate=wx.freebieJsonpTemplate||[]).push([[907],{866:function(e,t,p){var s=p(311);e.exports=s,e.exports.default=s.default}}]);
},{isPage:false,isComponent:false,currentFile:'pages/components/freebie/taro.js'});$gwx85_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx85_XC_0 || [];
function gz$gwx85_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx85_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx85_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx85_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[8],'i',[[7],[3,'i']]],[[8],'l',[[7],[3,'l']]]])
Z([3,'tmpl_0_container'])
})(__WXML_GLOBAL__.ops_cached.$gwx85_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx85_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx85_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx85_XC_0=true;
var x=['./pages/components/freebie/comp.wxml','./base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx85_XC_0_1()
var xC=e_[x[0]].i
_ai(xC,x[1],e_,x[0],1,1)
var oD=_v()
_(r,oD)
var fE=_oz(z,1,e,s,gg)
var cF=_gd(x[0],fE,e_,d_)
if(cF){
var hG=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[0],2,14)
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx85_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx85_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/components/freebie/comp.wxml'] = [$gwx85_XC_0, './pages/components/freebie/comp.wxml'];else __wxAppCode__['pages/components/freebie/comp.wxml'] = $gwx85_XC_0( './pages/components/freebie/comp.wxml' );
	;__wxRoute = "pages/components/freebie/comp";__wxRouteBegin = true;__wxAppCurrentFile__="pages/components/freebie/comp.js";define("pages/components/freebie/comp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./runtime"),(wx.freebieJsonpTemplate=wx.freebieJsonpTemplate||[]).push([[862],{367:function(e){e.exports=require("@plato/tarojs/runtime")},625:function(e,n,t){var o=t(367);Component(o.createRecursiveComponentConfig())}},function(e){!function(n){e(e.s=n)}(625)}]);
},{isPage:false,isComponent:true,currentFile:'pages/components/freebie/comp.js'});require("pages/components/freebie/comp.js");$gwx85_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx85_XC_1 || [];
function gz$gwx85_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx85_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx85_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx85_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'i']],[3,'cn']])
Z([3,'sid'])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[1,'']]])
Z([3,'tmpl_0_container'])
})(__WXML_GLOBAL__.ops_cached.$gwx85_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx85_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx85_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx85_XC_1=true;
var x=['./pages/components/freebie/custom-wrapper.wxml','./base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx85_XC_1_1()
var cI=e_[x[0]].i
_ai(cI,x[1],e_,x[0],1,1)
var oJ=_v()
_(r,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
var xQ=_oz(z,3,tM,aL,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,2,tM,aL,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],3,18)
return eN
}
oJ.wxXCkey=2
_2z(z,0,lK,e,s,gg,oJ,'item','index','sid')
cI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx85_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx85_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/components/freebie/custom-wrapper.wxml'] = [$gwx85_XC_1, './pages/components/freebie/custom-wrapper.wxml'];else __wxAppCode__['pages/components/freebie/custom-wrapper.wxml'] = $gwx85_XC_1( './pages/components/freebie/custom-wrapper.wxml' );
	;__wxRoute = "pages/components/freebie/custom-wrapper";__wxRouteBegin = true;__wxAppCurrentFile__="pages/components/freebie/custom-wrapper.js";define("pages/components/freebie/custom-wrapper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./runtime"),(wx.freebieJsonpTemplate=wx.freebieJsonpTemplate||[]).push([[744],{367:function(e){e.exports=require("@plato/tarojs/runtime")},259:function(e,n,t){var r=t(367);Component(r.createRecursiveComponentConfig("custom-wrapper"))}},function(e){!function(n){e(e.s=n)}(259)}]);
},{isPage:false,isComponent:true,currentFile:'pages/components/freebie/custom-wrapper.js'});require("pages/components/freebie/custom-wrapper.js");$gwx85_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx85_XC_2 || [];
function gz$gwx85_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx85_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx85_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx85_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx85_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx85_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx85_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx85_XC_2=true;
var x=['./pages/components/freebie/pages/index/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx85_XC_2_1()
var hU=e_[x[0]].i
_ai(hU,x[1],e_,x[0],1,1)
var oV=_v()
_(r,oV)
var cW=_oz(z,1,e,s,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],2,14)
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx85_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx85_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/components/freebie/pages/index/index.wxml'] = [$gwx85_XC_2, './pages/components/freebie/pages/index/index.wxml'];else __wxAppCode__['pages/components/freebie/pages/index/index.wxml'] = $gwx85_XC_2( './pages/components/freebie/pages/index/index.wxml' );
	;__wxRoute = "pages/components/freebie/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/components/freebie/pages/index/index.js";define("pages/components/freebie/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(){function e(e,t){var n=[],r=!0,o=!1,i=void 0;try{for(var a,c=e[Symbol.iterator]();!(r=(a=c.next()).done)&&(n.push(a.value),!t||n.length!==t);r=!0);}catch(e){o=!0,i=e}finally{try{!r&&c.return&&c.return()}finally{if(o)throw i}}return n}return function(t,n){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,n);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),t="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};require("../../runtime"),require("../../taro"),(wx.freebieJsonpTemplate=wx.freebieJsonpTemplate||[]).push([[421],{440:function(n,r,o){function i(e){if(Array.isArray(e))return e}function a(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=n){var r,o,i,a,c=[],u=!0,l=!1;try{if(i=(n=n.call(e)).next,0===t){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=i.call(n)).done)&&(c.push(r.value),c.length!==t);u=!0);}catch(e){l=!0,o=e}finally{try{if(!u&&null!=n.return&&(a=n.return(),Object(a)!==a))return}finally{if(l)throw o}}return c}}function c(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function u(e,t){if(e){if("string"==typeof e)return c(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?c(e,t):void 0}}function l(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function s(e,t){return i(e)||a(e,t)||u(e,t)||l()}function d(e){return(d="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return void 0===e?"undefined":t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":void 0===e?"undefined":t(e)})(e)}function f(e,t){if("object"!=d(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0!==n){var r=n.call(e,t||"default");if("object"!=d(r))return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}function p(e){var t=f(e,"string");return"symbol"==d(t)?t:t+""}function v(e,t,n){return(t=p(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function m(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function h(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?m(Object(n),!0).forEach(function(t){v(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):m(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function g(e,t){var n="atom"+ ++te,r={toString:function(){return n}};return"function"==typeof e?r.read=e:(r.init=e,r.read=_,r.write=b),t&&(r.write=t),r}function _(e){return e(this)}function b(e,t,n){return t(this,"function"==typeof n?n(e(this)):n)}function y(t,n){var r=Se(n),o=(0,H.useReducer)(function(e){var n=r.get(t);return Object.is(e[0],n)&&e[1]===r&&e[2]===t?e:[n,r,t]},void 0,function(){return[r.get(t),r,t]}),i=e(o,2),a=e(i[0],3),c=a[0],u=a[1],l=a[2],s=i[1],d=c;u===r&&l===t||(s(),d=r.get(t));var f=null==n?void 0:n.delay;return(0,H.useEffect)(function(){var e=r.sub(t,function(){"number"!=typeof f?s():setTimeout(s,f)});return s(),e},[r,t,f]),(0,H.useDebugValue)(d),Ne(d)?Pe(d):d}function w(e,t){var n=Se(t);return(0,H.useCallback)(function(){for(var t=arguments.length,r=Array(t),o=0;o<t;o++)r[o]=arguments[o];if(!("write"in e))throw new Error("not writable atom");return n.set.apply(n,[e].concat(r))},[n,e])}function x(e,t){return[y(e,t),w(e,t)]}function k(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function j(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,p(r.key),r)}}function C(e,t,n){return t&&j(e.prototype,t),n&&j(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function E(e){return(E=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function S(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(S=function(){return!!e})()}function T(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function N(e,t){if(t&&("object"===d(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return T(e)}function P(e,t,n){return t=E(t),N(e,S()?Reflect.construct(t,n||[],E(e).constructor):t.apply(e,n))}function O(e,t){return(O=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}function I(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&O(e,t)}function A(){function e(e,t,n){return Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}),e[t]}function t(e,t,n,o){var i=t&&t.prototype instanceof r?t:r,a=Object.create(i.prototype),c=new p(o||[]);return b(a,"_invoke",{value:u(e,n,c)}),a}function n(e,t,n){try{return{type:"normal",arg:e.call(t,n)}}catch(e){return{type:"throw",arg:e}}}function r(){}function o(){}function i(){}function a(t){["next","throw","return"].forEach(function(n){e(t,n,function(e){return this._invoke(n,e)})})}function c(e,t){function r(o,i,a,c){var u=n(e[o],e,i);if("throw"!==u.type){var l=u.arg,s=l.value;return s&&"object"==d(s)&&_.call(s,"__await")?t.resolve(s.__await).then(function(e){r("next",e,a,c)},function(e){r("throw",e,a,c)}):t.resolve(s).then(function(e){l.value=e,a(l)},function(e){return r("throw",e,a,c)})}c(u.arg)}var o;b(this,"_invoke",{value:function(e,n){function i(){return new t(function(t,o){r(e,n,t,o)})}return o=o?o.then(i,i):i()}})}function u(e,t,r){var o=j;return function(i,a){if(o===E)throw Error("Generator is already running");if(o===S){if("throw"===i)throw a;return{value:m,done:!0}}for(r.method=i,r.arg=a;;){var c=r.delegate;if(c){var u=l(c,r);if(u){if(u===T)continue;return u}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if(o===j)throw o=S,r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);o=E;var s=n(e,t,r);if("normal"===s.type){if(o=r.done?S:C,s.arg===T)continue;return{value:s.arg,done:r.done}}"throw"===s.type&&(o=S,r.method="throw",r.arg=s.arg)}}}function l(e,t){var r=t.method,o=e.iterator[r];if(o===m)return t.delegate=null,"throw"===r&&e.iterator.return&&(t.method="return",t.arg=m,l(e,t),"throw"===t.method)||"return"!==r&&(t.method="throw",t.arg=new TypeError("The iterator does not provide a '"+r+"' method")),T;var i=n(o,e.iterator,t.arg);if("throw"===i.type)return t.method="throw",t.arg=i.arg,t.delegate=null,T;var a=i.arg;return a?a.done?(t[e.resultName]=a.value,t.next=e.nextLoc,"return"!==t.method&&(t.method="next",t.arg=m),t.delegate=null,T):a:(t.method="throw",t.arg=new TypeError("iterator result is not an object"),t.delegate=null,T)}function s(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function f(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function p(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(s,this),this.reset(!0)}function v(e){if(e||""===e){var t=e[w];if(t)return t.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var n=-1,r=function t(){for(;++n<e.length;)if(_.call(e,n))return t.value=e[n],t.done=!1,t;return t.value=m,t.done=!0,t};return r.next=r}}throw new TypeError(d(e)+" is not iterable")}A=function(){return h};var m,h={},g=Object.prototype,_=g.hasOwnProperty,b=Object.defineProperty||function(e,t,n){e[t]=n.value},y="function"==typeof Symbol?Symbol:{},w=y.iterator||"@@iterator",x=y.asyncIterator||"@@asyncIterator",k=y.toStringTag||"@@toStringTag";try{e({},"")}catch(m){e=function(e,t,n){return e[t]=n}}h.wrap=t;var j="suspendedStart",C="suspendedYield",E="executing",S="completed",T={},N={};e(N,w,function(){return this});var P=Object.getPrototypeOf,O=P&&P(P(v([])));O&&O!==g&&_.call(O,w)&&(N=O);var I=i.prototype=r.prototype=Object.create(N);return o.prototype=i,b(I,"constructor",{value:i,configurable:!0}),b(i,"constructor",{value:o,configurable:!0}),o.displayName=e(i,k,"GeneratorFunction"),h.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===o||"GeneratorFunction"===(t.displayName||t.name))},h.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,i):(t.__proto__=i,e(t,k,"GeneratorFunction")),t.prototype=Object.create(I),t},h.awrap=function(e){return{__await:e}},a(c.prototype),e(c.prototype,x,function(){return this}),h.AsyncIterator=c,h.async=function(e,n,r,o,i){void 0===i&&(i=Promise);var a=new c(t(e,n,r,o),i);return h.isGeneratorFunction(n)?a:a.next().then(function(e){return e.done?e.value:a.next()})},a(I),e(I,k,"Generator"),e(I,w,function(){return this}),e(I,"toString",function(){return"[object Generator]"}),h.keys=function(e){var t=Object(e),n=[];for(var r in t)n.push(r);return n.reverse(),function e(){for(;n.length;){var r=n.pop();if(r in t)return e.value=r,e.done=!1,e}return e.done=!0,e}},h.values=v,p.prototype={constructor:p,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=m,this.done=!1,this.delegate=null,this.method="next",this.arg=m,this.tryEntries.forEach(f),!e)for(var t in this)"t"===t.charAt(0)&&_.call(this,t)&&!isNaN(+t.slice(1))&&(this[t]=m)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){function t(t,r){return i.type="throw",i.arg=e,n.next=t,r&&(n.method="next",n.arg=m),!!r}if(this.done)throw e;for(var n=this,r=this.tryEntries.length-1;r>=0;--r){var o=this.tryEntries[r],i=o.completion;if("root"===o.tryLoc)return t("end");if(o.tryLoc<=this.prev){var a=_.call(o,"catchLoc"),c=_.call(o,"finallyLoc");if(a&&c){if(this.prev<o.catchLoc)return t(o.catchLoc,!0);if(this.prev<o.finallyLoc)return t(o.finallyLoc)}else if(a){if(this.prev<o.catchLoc)return t(o.catchLoc,!0)}else{if(!c)throw Error("try statement without catch or finally");if(this.prev<o.finallyLoc)return t(o.finallyLoc)}}}},abrupt:function(e,t){for(var n=this.tryEntries.length-1;n>=0;--n){var r=this.tryEntries[n];if(r.tryLoc<=this.prev&&_.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var o=r;break}}o&&("break"===e||"continue"===e)&&o.tryLoc<=t&&t<=o.finallyLoc&&(o=null);var i=o?o.completion:{};return i.type=e,i.arg=t,o?(this.method="next",this.next=o.finallyLoc,T):this.complete(i)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),T},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.finallyLoc===e)return this.complete(n.completion,n.afterLoc),f(n),T}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.tryLoc===e){var r=n.completion;if("throw"===r.type){var o=r.arg;f(n)}return o}}throw Error("illegal catch attempt")},delegateYield:function(e,t,n){return this.delegate={iterator:v(e),resultName:t,nextLoc:n},"next"===this.method&&(this.arg=m),T}},h}function L(e,t,n,r,o,i,a){try{var c=e[i](a),u=c.value}catch(e){return void n(e)}c.done?t(u):Promise.resolve(u).then(r,o)}function R(e){return function(){var t=this,n=arguments;return new Promise(function(r,o){function i(e){L(c,r,o,i,a,"next",e)}function a(e){L(c,r,o,i,a,"throw",e)}var c=e.apply(t,n);i(void 0)})}}function V(e,t){if(null==e)return{};var n,r,o={},i=Object.keys(e);for(r=0;r<i.length;r++)n=i[r],t.indexOf(n)>=0||(o[n]=e[n]);return o}function D(e,t){if(null==e)return{};var n,r,o=V(e,t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(r=0;r<i.length;r++)n=i[r],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(o[n]=e[n])}return o}function q(e){if(Array.isArray(e))return c(e)}function M(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}function B(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function F(e){return q(e)||M(e)||u(e)||B()}function U(e){return e=e||Rt.userAgent,/ip(hone|od)|ipad/i.test(e)}function G(e){e?encodeURIComponent(e):encodeURIComponent(qt.location.href),(new Date).getTime(),Ve.navigateTo({url:"/pages/my_pages/accountv2/index?navBackType=navigateBack&title=completeAccount"})}function J(e){Ve.navigateTo({url:"/pages/gold/item/pages/detail/index?sku=".concat(e,"&wareId=").concat(e)})}function z(e,t){console.log("凑单页跳转",t),e&&Ve.navigateTo({url:""})}function W(){return(W=R(A().mark(function e(){var t;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return t={fp:"",jsToken:"",sdkToken:""},e.prev=1,e.next=4,new Promise(function(e){Bt.getJsToken(function(t){e(t)},2e3)}).catch(function(){return t});case 4:return e.abrupt("return",e.sent);case 7:return e.prev=7,e.t0=e.catch(1),e.abrupt("return",t);case 10:case"end":return e.stop()}},e,null,[[1,7]])}))).apply(this,arguments)}function Y(){return(Y=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}function Q(e){return"[object Object]"===Object.prototype.toString.call(e)}function Z(e){return"[object Function]"===Object.prototype.toString.call(e)}function $(e,t){function n(e){var n=e-v,r=e-m;return null===v||n>=t||n<0||g&&r>=d}function r(){var e=Date.now();if(n(e))return i(e);p=setTimeout(r,function(e){var n=e-m,r=t-(e-v);return g?Math.min(r,d-n):r}(e))}function o(e){return m=e,p=setTimeout(r,t),h?a(e):f}function i(e){return p=null,_&&l?a(e):(l=null,s=null,f)}function a(t){var n=l,r=s;return l=null,s=null,m=t,f=e.apply(r,n)}function c(){var e=Date.now(),i=n(e);if(l=arguments,s=this,v=e,i){if(null===p)return o(v);if(g)return p=setTimeout(r,t),a(v)}return null===p&&(p=setTimeout(r,t)),f}var u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},l=null,s=null,d=null,f=null,p=null,v=null,m=0,h=!1,g=!1,_=!0;if(!Z(e))throw new TypeError("Expected a function");return t=+t||0,Q(u)&&(h=!!u.leading,g="maxWait"in u,d=g?Math.max(u.maxWait||0,t):d,_="trailing"in u?!!u.trailing:_),c.cancel=function(){null!==p&&clearTimeout(p),m=0,l=null,v=null,s=null,p=null},c.flush=function(){return null===p?f:i(Date.now())},c}o.d(r,{A:function(){return $n}});var H=o(412),X=o.n(H),K=X(),ee=require("@plato/tarojs/components"),te=0,ne=function(e,t){return e.unstable_is?e.unstable_is(t):t===e},re=function(e){return"init"in e},oe=function(e){return!!e.write},ie=new WeakMap,ae=function(e,t){ie.set(e,t),e.catch(function(){}).finally(function(){return ie.delete(e)})},ce=function(e,t){var n=ie.get(e);n&&(ie.delete(e),n(t))},ue=function(e,t){e.status="fulfilled",e.value=t},le=function(e,t){e.status="rejected",e.reason=t},se=function(e){return"function"==typeof(null==e?void 0:e.then)},de=function(e,t){return!!e&&"v"in e&&"v"in t&&Object.is(e.v,t.v)},fe=function(e,t){return!!e&&"e"in e&&"e"in t&&Object.is(e.e,t.e)},pe=function(e){return!!e&&"v"in e&&e.v instanceof Promise},ve=function(e,t){return"v"in e&&"v"in t&&e.v.orig&&e.v.orig===t.v.orig},me=function(e){if("e"in e)throw e.e;return e.v},he=function(){var t=new WeakMap,n=new WeakMap,r=[],o=new WeakMap,i=void 0,a=void 0;i=new Set,a=new Set;var c=function(e){return t.get(e)},u=function e(t,n){n.d.forEach(function(n,i){var a;if(!o.has(i)){var u=c(i);null==(a=r[r.length-1])||a.add(i),o.set(i,[u,new Set]),u&&e(i,u)}o.get(i)[1].add(t)})},l=function(e,n){var i;Object.freeze(n);var a=c(e);if(t.set(e,n),o.has(e)||(null==(i=r[r.length-1])||i.add(e),o.set(e,[a,new Set]),u(e,n)),pe(a)){var l="v"in n?n.v instanceof Promise?n.v:Promise.resolve(n.v):Promise.reject(n.e);a.v!==l&&ce(a.v,l)}},s=function(e,t,n,r){var o=new Map(r?t.d:null),i=!1;n.forEach(function(n,r){!n&&ne(e,r)&&(n=t),n?(o.set(r,n),t.d.get(r)!==n&&(i=!0)):console.warn("[Bug] atom state not found")}),(i||t.d.size!==o.size)&&(t.d=o)},d=function(e,t,n,r){var o=c(e),i={d:(null==o?void 0:o.d)||new Map,v:t};if(n&&s(e,i,n,r),de(o,i)&&o.d===i.d)return o;if(pe(o)&&pe(i)&&ve(o,i)){if(o.d===i.d)return o;i.v=o.v}return l(e,i),i},f=function(e,t,r,o){if(se(t)){var i=void 0,a=function(){var t=c(e);if(pe(t)&&t.v===u){var o=d(e,u,r);n.has(e)&&t.d!==o.d&&w(e,o,t.d)}},u=new Promise(function(e,n){var r=!1;t.then(function(t){r||(r=!0,ue(u,t),e(t),a())},function(e){r||(r=!0,le(u,e),n(e),a())}),i=function(t){r||(r=!0,t.then(function(e){return ue(u,e)},function(e){return le(u,e)}),e(t))}});return u.orig=t,u.status="pending",ae(u,function(e){e&&i(e),null==o||o()}),d(e,u,r,!0)}return d(e,t,r)},p=function(e,t,n){var r=c(e),o={d:(null==r?void 0:r.d)||new Map,e:t};return n&&s(e,o,n),fe(r,o)&&r.d===o.d?r:(l(e,o),o)},v=function t(r,o){var i=c(r);if(!o&&i){if(n.has(r))return i;if(Array.from(i.d).every(function(n){var o=e(n,2),i=o[0],a=o[1];if(i===r)return!0;var c=t(i);return c===a||de(c,a)}))return i}var a=new Map,u=!0,l=void 0,s=void 0,d={get signal(){return l||(l=new AbortController),l.signal},get setSelf(){return oe(r)||console.warn("setSelf function cannot be used with read-only atom"),!s&&oe(r)&&(s=function(){for(var e=arguments.length,t=Array(e),n=0;n<e;n++)t[n]=arguments[n];if(u&&console.warn("setSelf function cannot be called in sync"),!u)return g.apply(void 0,[r].concat(t))}),s}};try{var v=r.read(function(e){if(ne(r,e)){var n=c(e);if(n)return a.set(e,n),me(n);if(re(e))return a.set(e,void 0),e.init;throw new Error("no atom init")}var o=t(e);return a.set(e,o),me(o)},d);return f(r,v,a,function(){return null==l?void 0:l.abort()})}catch(e){return p(r,e,a)}finally{u=!1}},m=function(e){var t=function(e){var t,r,i=new Set(null==(t=n.get(e))?void 0:t.t);return null==(r=o.get(e))||r[1].forEach(function(e){i.add(e)}),i},r=new Array,i=new Set;!function e(n){if(!i.has(n)){i.add(n);var o=!0,a=!1,c=void 0;try{for(var u,l=t(n)[Symbol.iterator]();!(o=(u=l.next()).done);o=!0){var s=u.value;n!==s&&e(s)}}catch(e){a=!0,c=e}finally{try{!o&&l.return&&l.return()}finally{if(a)throw c}}r.push(n)}}(e);for(var a=new Set([e]),u=r.length-1;u>=0;--u){var l=r[u],s=c(l);if(s){var d=!1,f=!0,p=!1,m=void 0;try{for(var h,g=s.d.keys()[Symbol.iterator]();!(f=(h=g.next()).done);f=!0){var _=h.value;if(_!==l&&a.has(_)){d=!0;break}}}catch(e){p=!0,m=e}finally{try{!f&&g.return&&g.return()}finally{if(p)throw m}}if(d){var b=v(l,!0);de(s,b)||a.add(l)}}}},h=function e(t){for(var n=arguments.length,o=Array(n>1?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return t.write.apply(t,[function(e){return me(v(e))},function(n){for(var o=arguments.length,a=Array(o>1?o-1:0),u=1;u<o;u++)a[u-1]=arguments[u];var l=r.length>0,s=void 0;if(l||r.push(new Set([n])),ne(t,n)){if(!re(n))throw new Error("atom not writable");var d=c(n),p=f(n,a[0]);de(d,p)||m(n)}else s=e.apply(void 0,[n].concat(a));if(!l){var v=x(r.pop());i.forEach(function(e){return e({type:"async-write",flushed:v})})}return s}].concat(o))},g=function(e){for(var t=arguments.length,n=Array(t>1?t-1:0),o=1;o<t;o++)n[o-1]=arguments[o];r.push(new Set([e]));var a=h.apply(void 0,[e].concat(n)),c=x(r.pop());return i.forEach(function(e){return e({type:"write",flushed:c})}),a},_=function e(t,r,o){var i,u=n.get(t);if(u)return r&&u.t.add(r),u;var l=o||[];null==(i=c(t))||i.d.forEach(function(n,r){r!==t&&e(r,t,l)}),v(t);var s={t:new Set(r&&[r]),l:new Set};if(n.set(t,s),a.add(t),oe(t)&&t.onMount){var d=t.onMount;l.push(function(){var e=d(function(){for(var e=arguments.length,n=Array(e),r=0;r<e;r++)n[r]=arguments[r];return g.apply(void 0,[t].concat(n))});e&&(s.u=e)})}return o||l.forEach(function(e){return e()}),s},b=function(e,t){return!t.l.size&&(!t.t.size||1===t.t.size&&t.t.has(e))},y=function e(t,r){if(b(t,r)){var o=r.u;o&&o(),n.delete(t),a.delete(t);var i=c(t);i?(pe(i)&&ce(i.v),i.d.forEach(function(r,o){if(o!==t){var i=n.get(o);i&&(i.t.delete(t),e(o,i))}})):console.warn("[Bug] could not find atom state to unmount",t)}},w=function(e,t,r){var o=new Set(t.d.keys()),i=new Set;null==r||r.forEach(function(t,r){if(o.has(r))o.delete(r);else{i.add(r);var a=n.get(r);a&&a.t.delete(e)}}),o.forEach(function(t){_(t,e)}),i.forEach(function(e){var t=n.get(e);t&&y(e,t)})},x=function(t){var r=void 0;r=new Set;var i=[];return t.forEach(function t(n){var r;if(o.has(n)){var a=o.get(n),u=e(a,2),l=u[0],s=u[1];o.delete(n),i.push([n,l]),s.forEach(t),null==(r=c(n))||r.d.forEach(function(e,n){return t(n)})}}),i.forEach(function(t){var o=e(t,2),i=o[0],a=o[1],u=c(i);if(u){if(u!==a){var l=n.get(i);l&&u.d!==(null==a?void 0:a.d)&&w(i,u,null==a?void 0:a.d),l&&(pe(a)||!de(a,u)&&!fe(a,u))&&(l.l.forEach(function(e){return e()}),r.add(i))}}else console.warn("[Bug] no atom state to flush")}),r};return{get:function(e){return me(v(e))},set:g,sub:function(e,t){var n=_(e),r=x([e]),o=n.l;return o.add(t),i.forEach(function(e){return e({type:"sub",flushed:r})}),function(){o.delete(t),y(e,n),i.forEach(function(e){return e({type:"unsub"})})}},dev_subscribe_store:function(e){return i.add(e),function(){i.delete(e)}},dev_get_mounted_atoms:function(){return a.values()},dev_get_atom_state:function(e){return t.get(e)},dev_get_mounted:function(e){return n.get(e)},dev_restore_atoms:function(t){r.push(new Set);var n=!0,o=!1,a=void 0;try{for(var c,u=t[Symbol.iterator]();!(n=(c=u.next()).done);n=!0){var l=e(c.value,2),s=l[0],d=l[1];re(s)&&(f(s,d),m(s))}}catch(e){o=!0,a=e}finally{try{!n&&u.return&&u.return()}finally{if(o)throw a}}var p=x(r.pop());i.forEach(function(e){return e({type:"restore",flushed:p})})}}},ge=void 0;Symbol("CONTINUE_PROMISE");var _e,be,ye,we,xe,ke,je=he,Ce=function(){return ge||(ge=he(),globalThis.__JOTAI_DEFAULT_STORE__||(globalThis.__JOTAI_DEFAULT_STORE__=ge),globalThis.__JOTAI_DEFAULT_STORE__!==ge&&console.warn("Detected multiple Jotai instances. It may cause unexpected behavior with the default store. https://github.com/pmndrs/jotai/discussions/2044")),ge},Ee=(0,H.createContext)(void 0),Se=function(e){var t=(0,H.useContext)(Ee);return(null==e?void 0:e.store)||t||Ce()},Te=function(e){var t=e.children,n=e.store,r=(0,H.useRef)();return n||r.current||(r.current=je()),(0,H.createElement)(Ee.Provider,{value:n||r.current},t)},Ne=function(e){return"function"==typeof(null==e?void 0:e.then)},Pe=H.use||function(e){if("pending"===e.status)throw e;if("fulfilled"===e.status)return e.value;throw"rejected"===e.status?e.reason:(e.status="pending",e.then(function(t){e.status="fulfilled",e.value=t},function(t){e.status="rejected",e.reason=t}),e)},Oe=require("@plato/tarojs/react-jsx-runtime"),Ie=function(e){return function(t){return(0,Oe.jsx)(Te,{children:(0,Oe.jsx)(e,h({},t))})}},Ae=K,Le={error:"https://storage.360buyimg.com/static-common/checkout/error.svg",close:"https://img20.360buyimg.com/img/jfs/t1/174902/9/42203/193/66014920F5974726d/a96460ac73760c30.png"},Re=o(866),Ve=o.n(Re)(),De={},qe=null===(_e=wx.JD)||void 0===_e||null===(_e=_e.bridge)||void 0===_e?void 0:_e.cookie;qe&&(De.cookie={set:function(e,t){return new Promise(function(n,r){qe.setCookie({data:v({},e,t),defaultExpires:!0,cb:function(e,t){return e?r(e):n(t)}})})}});var Me=null===(be=wx.JD)||void 0===be||null===(be=be.bridge)||void 0===be?void 0:be.wxpay;if(Me){var Be="applet_FvkZqAZe";De.wxpay={getDfid:Me.getDfid&&function(e){return Me.getDfid(e,Be).then(function(e){if("0"!==e.errCode)throw new Error(e.msg);return h(h({},e),{},{appId:Be})})},requestPay:Me.requestPay&&function(e){return new Promise(function(t,n){Me.requestPay({appId:Be,dealId:e.dealId,wxpap:e.wxpap,source:e.scene,callback:function(e){e?n(e):t()}})})}}}var Fe,Ue,Ge,Je=null===(ye=wx.JD)||void 0===ye||null===(ye=ye.bridge)||void 0===ye?void 0:ye.report;Je&&(De.report={pv:null===(Fe=Je.manager)||void 0===Fe?void 0:Fe.setCurrentPageAndAddPv,rd:null===(Ue=Je.ptag)||void 0===Ue?void 0:Ue.addPtag,exposure:null===(Ge=Je.manager)||void 0===Ge?void 0:Ge.addPtagExposure});var ze=null===(we=wx.JD)||void 0===we||null===(we=we.bridge)||void 0===we?void 0:we.state;ze&&(De.state={get:function(e){return ze[e]}});var We=null===(xe=wx.JD)||void 0===xe||null===(xe=xe.bridge)||void 0===xe?void 0:xe.config;We&&(De.config={get:function(e){return We(e)}}),De.libs=null===(ke=wx.JD)||void 0===ke||null===(ke=ke.bridge)||void 0===ke?void 0:ke.libs;var Ye,Qe=De,Ze={get:(o(367).document,o(367).window,function(){var e=R(A().mark(function e(t){var n,r,o,i,a,c;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.next=15;break;case 5:if(n=(void 0)[2],e.prev=6,!/(%[0-9A-F]{2}){2,}/.test(n)){e.next=9;break}return e.abrupt("return",decodeURIComponent(n));case 9:return e.abrupt("return",unescape(n));case 12:return e.prev=12,e.t0=e.catch(6),e.abrupt("return",unescape(n));case 15:return e.next=17,Ve.getStorage({key:"cookies"});case 17:if(r=e.sent,o=r.data,i=o._expire,a=o._data,!(i<=Date.now())){e.next=23;break}throw new Error("cookies expire");case 23:if(t in a){e.next=25;break}throw new Error('cookies["'.concat(t,'"] not exists'));case 25:if(!("session"!==(c=a[t]).expires&&new Date(c.expires)<=new Date)){e.next=28;break}throw new Error('cookies["'.concat(t,'"] expire'));case 28:return e.abrupt("return",c.value);case 29:case"end":return e.stop()}},e,null,[[6,12]])}));return function(t){return e.apply(this,arguments)}}()),getAll:function(){var e=R(A().mark(function e(){var t,n,r,o,i,a,c;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.next=4;break;case 4:return e.next=6,Ve.getStorage({key:"cookies"});case 6:if(t=e.sent,n=t.data,r=n._expire,o=n._data,!(r<=Date.now())){e.next=12;break}throw new Error("cookies expire");case 12:for(a in i={},o)("session"===(c=o[a]).expires||new Date(c.expires)>new Date)&&(i[a]=c.value);return e.abrupt("return",i);case 15:case"end":return e.stop()}},e)}));return function(){return e.apply(this,arguments)}}(),set:function(){var e=R(A().mark(function e(t,n,r){var o,i,a,c,u,l,s,d,f,p,v;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:a=(i=r||{}).domain,c=i.path,u=i.secure,l=i.expires,s=void 0===l?8760:l,e.next=5;break;case 5:if(null===(o=Qe.cookie)||void 0===o||!o.set){e.next=7;break}return e.abrupt("return",Qe.cookie.set(t,n));case 7:return d={name:t,value:n,expires:new Date(Date.now()+36e5*s).toUTCString()},e.next=10,Ve.getStorage({key:"cookies"}).catch(function(){return{data:{}}});case 10:return f=e.sent,p=f.data._data,v=void 0===p?{}:p,v[t]=d,e.next=16,Ve.setStorage({key:"cookies",data:{_data:v,_expire:987654321e4}});case 16:case"end":return e.stop()}},e)}));return function(t,n,r){return e.apply(this,arguments)}}()},$e=function(){try{var e,t;return null===(e=(t=wx).getLaunchOptionsSync)||void 0===e?void 0:e.call(t)}catch(e){console.error(e)}}(),He=(null===$e||void 0===$e||null===(Ye=$e.query)||void 0===Ye?void 0:Ye.env)||"undefined",Xe={appId:wx.getAccountInfoSync().miniProgram.appId,version:"1.0.0",baseURL:function(){var e=function(){var e;return"release"===(null===(e=wx.getAccountInfoSync().miniProgram)||void 0===e?void 0:e.envVersion)}(),t=null===He||void 0===He?void 0:He.split(".")[0];return"prod"===t||e?"https://api.m.jd.com":"dev"===t?"https://beta-api.m.jd.com":"https://api.m.jd.com"}(),channel:null===He||void 0===He?void 0:He.split(".")[1],imgBaseURL:"https://img10.360buyimg.com/mobilecms/s200x200_",appid:{weapp:"wx_sm_core",h5:"m_core"}.weapp,token:{weapp:"1999de6cba778f25f29720b0bbf7ff8b",h5:"3852b12f8c4d869b7ed3e2b3c68c9436"}.weapp,tenantCode:{weapp:"jgminise",h5:"jgm"}.weapp,bizModeClientType:{weapp:"WxMiniProgram",h5:"M"}.weapp,loginType:{weapp:11,h5:11}.weapp,netBuySourceType:{weapp:5,h5:5}.weapp,bizModelCode:"3",externalLoginType:1,fasten:"5eceb",ump:5e3};o(367).document,o(367).navigator;var Ke,et=o(367).window,tt="https://api.m.jd.com/client.action",nt="wx_xcx_common",rt={badjs:function(){var e=R(A().mark(function e(t,n){var r,o,i,a,c,u,l,s,d,f,p,v,m,h;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.next=5;break;case 5:return e.next=8,Ve.getSystemInfo();case 8:return o=e.sent,i=o.SDKVersion,a=void 0===i?"":i,c=o.version,u=void 0===c?"":c,l=o.platform,s=void 0===l?"":l,d=Ve.getCurrentPages(),f=Ve.getCurrentInstance(),p=f.router,e.next=19,Ze.getAll();case 19:v=e.sent,m=null!==p&&void 0!==p&&p.params?Object.keys(p.params).map(function(e){return"".concat(e,"=").concat(p.params[e])}).join("&"):"",h=[355,1,-1,0,encodeURIComponent(d&&(null===(r=d[d.length-2])||void 0===r?void 0:r.route)||"pages/list/index"),encodeURIComponent("[raw]APP"),encodeURIComponent(encodeURIComponent("Params: ".concat(m,"\r\n").concat(t))),-1,encodeURIComponent(["".concat(Xe.version,"(taro-template").concat(n?".".concat(n):"",")"),"path=".concat(null===p||void 0===p?void 0:p.path.substring(1)),"sdk=".concat(a),"wx=".concat(u),"platform=".concat(s)].join("&"))].join("|"),Ve.request({url:tt,method:"POST",header:{"content-type":"application/x-www-form-urlencoded",cookie:Object.keys(v).map(function(e){return"".concat(encodeURIComponent(e),"=").concat(encodeURIComponent(v[e]))}).join(";"),wqreferer:"".concat(null===p||void 0===p?void 0:p.path)},data:{appid:nt,functionId:"pingou_webmonitor_badjs",loginType:11,body:JSON.stringify({Content:h})}});case 23:case"end":return e.stop()}},e)}));return function(t,n){return e.apply(this,arguments)}}(),biz:function(){var e,t=!1,n=[];return!1===et._nb_needSampling&&(console.warn("biz report disabled"),t=!0),function(){var r=R(A().mark(function r(o,i,a){var c;return A().wrap(function(r){for(;;)switch(r.prev=r.next){case 0:if(!t){r.next=2;break}return r.abrupt("return");case 2:if(void 0===o.biz?n.push(h(h({},o),{},{biz:Xe.ump})):n.push(o),c=function(){var e=R(A().mark(function e(){var r,o,i,a;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:o=n.splice(0,n.length).map(function(e){return[e.biz,e.operation,e.code,0,e.message&&encodeURIComponent(e.message),void 0,e.duration].join("|")}).join(","),e.next=10;break;case 7:return e.next=9,new Promise(function(e){var t=new Image;t.onload=function(){e(void 0)},t.onerror=function(){e(void 0)},t.src=void 0});case 9:return e.abrupt("return");case 10:return e.next=12,Ze.getAll();case 12:return i=e.sent,a=Ve.getCurrentPages()||[],e.next=16,Ve.request({url:tt,method:"POST",header:{"content-type":"application/x-www-form-urlencoded",cookie:["wxapp_openid","wq_unionid","wq_skey","wq_uin","wid","pin","pt_pin","jdpin","wxapp_type","wxapp_version","visitkey","cid"].filter(function(e){return i[e]}).map(function(e){return"".concat(encodeURIComponent(e),"=").concat(encodeURIComponent(i[e]))}).join(";"),wqreferer:"".concat(null===(r=a[a.length-1])||void 0===r?void 0:r.route)},data:{appid:nt,functionId:"pingou_webmonitor_biz",loginType:11,body:JSON.stringify({contents:o})}}).then(function(e){var n=e.data;if("1"==="".concat(n.status)&&(t=!0),"0"!==n.errno)return Promise.reject(n)});case 16:case"end":return e.stop()}},e)}));return function(){return e.apply(this,arguments)}}(),e&&clearTimeout(e),!i){r.next=9;break}return r.next=8,new Promise(function(e,t){void 0!==a&&setTimeout(function(){e(void 0)},a),c().then(e).catch(t)});case 8:return r.abrupt("return");case 9:e=setTimeout(c,1e3);case 10:case"end":return r.stop()}},r)}));return function(e,t,n){return r.apply(this,arguments)}}()}()},ot={container:"with-catcher_container_pvxph",icon:"with-catcher_icon_Zn4Lq",text:"with-catcher_text_spRgP",btn:"with-catcher_btn_egiNY"},it=function(e){return function(t){function n(e){var t;return k(this,n),t=P(this,n,[e]),v(t,"handleReload",function(){t.setState({hasError:!1})}),t.state={hasError:!1},t}return I(n,Ae.Component),C(n,[{key:"componentDidCatch",value:function(e,t){console.error("catcher",e,t),rt.badjs("".concat(e.name,": ").concat(e.message,"\r\n").concat(e.stack||""),"render")}},{key:"render",value:function(){return this.state.hasError?(0,Oe.jsxs)(ee.View,{className:ot.container,children:[(0,Oe.jsx)(ee.Image,{className:ot.icon,mode:"aspectFit",src:Le.error}),(0,Oe.jsx)(ee.Text,{className:ot.text,children:"抢购异常火爆，请稍后再试"}),(0,Oe.jsx)(ee.Button,{className:ot.btn,onClick:this.handleReload,children:"重试"})]}):(0,Oe.jsx)(e,h({},this.props))}}],[{key:"getDerivedStateFromError",value:function(e){return{hasError:!0,error:e}}}])}()},at=Ae.createContext({getRoot:function(){return null}}),ct=function(e){return function(t){var n=(0,H.useRef)(null),r=(0,H.useMemo)(function(){return{getRoot:function(){return n.current}}},[]);return(0,Oe.jsxs)(at.Provider,{value:r,children:[(0,Oe.jsx)(e,h({},t)),(0,Oe.jsx)(ee.CustomWrapper,{children:(0,Oe.jsx)(ee.View,{ref:n})})]})}},ut=function(e){var t=e.mappings,n=e.reporter,r=Ae.createContext(void 0);return{useTracks:function(){var e=(0,H.useContext)(r);return(0,H.useMemo)(function(){return{point:function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];return null===e||void 0===e?void 0:e.point.apply(e,n)},setState:function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];return null===e||void 0===e?void 0:e.setState.apply(e,n)}}},[e])},withTracks:function(e){return function(o){var i=(0,H.useRef)({state:{}}),a=(0,H.useMemo)(function(){return{point:function(e,r){var o=t[e];o&&n({mapping:o,data:r,state:i.current.state})},setState:function(e,t){i.current.state[e]=t}}},[]);return(0,Oe.jsx)(r.Provider,{value:a,children:(0,Oe.jsx)(e,h({},o))})}},Track:function(e){var t=e.name,n=e.data,o=e.children,i=(0,H.useContext)(r),a=(0,H.useRef)();a.current=function(){null===i||void 0===i||i.point(t,n)};var c=Ae.Children.toArray(o).length;return(0,H.useEffect)(function(){var e;0===c&&(null===(e=a.current)||void 0===e||e.call(a))},[c]),0===c?null:(0,Oe.jsx)(Oe.Fragment,{children:Ae.Children.map(o,function(e){return e&&"object"===d(e)?Ae.cloneElement(e,{onClick:function(){var t,n,r;if(null===(t=a.current)||void 0===t||t.call(a),null!==(n=e.props)&&void 0!==n&&n.onClick)return(r=e.props).onClick.apply(r,arguments)}}):e})})}}},lt={promo_gift_popup_expo:{type:"click",value:"promo_gift_popup_expo"},promo_gift_popup_close:{type:"click",value:"promo_gift_popup_close"},promo_gift_popup_tab:{type:"click",value:"promo_gift_popup_tab"},promo_gift_popup_general_btn:{type:"click",value:"promo_gift_popup_general_btn"},promo_gift_popup_product:{type:"click",value:"promo_gift_popup_product"}},st=function(){var e,t,n=null===(e=Qe.libs)||void 0===e||null===(e=e.JDReport)||void 0===e||null===(t=e.instance)||void 0===t?void 0:t.call(e);return n?h(h({},n),{},{set:function(){}}):void 0},dt=function(){var e=R(A().mark(function e(t,n,r){var o,i,a,c,u,l,s,d,f,p;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,st();case 2:o=e.sent,(null===r||void 0===r?void 0:r.siteId)&&(null===o||void 0===o||o.set({siteId:r.siteId})),i=t.type,a=t.value,u=(c=n||{}).eparam,l=c.jparam,s=null===r||void 0===r?void 0:r.pname,d=null===r||void 0===r?void 0:r.pageId,f=null===r||void 0===r?void 0:r.params,p=null===r||void 0===r?void 0:r.level,"click"===i&&(null===o||void 0===o||o.click({pname:s,pageId:d,eid:a,eparam:u,jparam:l,pparam:f,elevel:p})),"pv"===i&&(null===o||void 0===o||o.pv({pname:s,pageId:d,pparam:f})),"expo"===i&&(null===o||void 0===o||o.exposure({pname:s,pageId:d,eid:a,eparam:u,jparam:l,pparam:f,elevel:p}));case 14:case"end":return e.stop()}},e)}));return function(t,n,r){return e.apply(this,arguments)}}(),ft=[],pt=Date.now(),vt=ut({mappings:lt,reporter:function(e){var t=e.mapping,n=e.data,r=e.state;Date.now()-pt>1e3?dt(t,n,r):(ft.push({mapping:t,data:n}),clearTimeout(Ke),Ke=setTimeout(function(){ft.splice(0,ft.length).forEach(function(e){dt(e.mapping,e.data,r)})},200))}}),mt=(vt.Track,vt.useTracks),ht=vt.withTracks;o(367).window;var gt=["url","state","params","title","webview"],_t=["url","state","params","title","webview"],bt=["url","state","params","title","webview"],yt=function(){return wx},wt=function(){var e="__router_state_key__",t=yt();return t[e]=t[e]||0,"".concat(t[e]++)},xt=function(){var e="__router_state_cache__",t=yt();return t[e]=t[e]||[],t[e]}(),kt=function(e){var t=e.url,n=e.state,r=e.params,o=e.title,i=e.webview,a=void 0===i?"../webview/index":i,c=D(e,gt);return Ve.navigateTo(h({url:jt.uri({url:t,state:n,params:r,title:o,webview:a})},c))},jt={uri:function(e){var t=e.url,n=e.state,r=e.params,o=e.title,i=e.webview,a=void 0===i?"../webview/index":i,c=s(t.split("#"),2),u=c[0],l=c[1],d=void 0===l?"":l,f=s(u.split("?"),2),p=f[0],v=f[1],m={};(void 0===v?"":v).split("&").forEach(function(e){var t=s(e.split("="),2),n=t[0],r=t[1];n&&r&&(m[n]=decodeURIComponent(r))});var g=h(h({},m),r);if(n){var _=wt();g.__state__=_,xt.push({id:_,state:n})}var b=Object.keys(g).map(function(e){var t=g[e];return void 0!==t&&"".concat(e,"=").concat(encodeURIComponent(t))}).filter(Boolean).join("&"),y="".concat(p).concat(b&&"?").concat(b).concat(d&&"#").concat(d);return a&&/^(https?:)?\/\//i.test(t)?jt.uri({url:a,params:{title:o,url:y.replace("http:","https:"),__state__:g.__state__}}):y},to:function(e){return kt(e)},redirect:function(e){var t=e.url,n=e.state,r=e.params,o=e.title,i=e.webview,a=D(e,_t);return Ve.redirectTo(h({url:jt.uri({url:t,state:n,params:r,title:o,webview:i})},a))},reLaunch:function(e){function t(t){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}(function(e){var t=e.url,n=e.state,r=e.params,o=e.title,i=e.webview,a=D(e,bt);return Ve.reLaunch(h({url:jt.uri({url:t,state:n,params:r,title:o,webview:i})},a))}),back:function(e){return Ve.navigateBack(e)},state:function(){var e,t,n,r,o=null===(e=Ve.getCurrentInstance())||void 0===e||null===(e=e.router)||void 0===e?void 0:e.params,i=(null===o||void 0===o?void 0:o.__state__)||(null===o||void 0===o?void 0:o.__pid);if(i)return null!==o&&void 0!==o&&o.__state__?null===(t=xt.find(function(e){return e.id===i}))||void 0===t?void 0:t.state:null===Qe||void 0===Qe||null===(n=Qe.state)||void 0===n||null===(r=n.get)||void 0===r?void 0:r.call(n,i)},params:function(){var e,t={},n=null===(e=Ve.getCurrentInstance().router)||void 0===e?void 0:e.params;n&&Object.keys(n).forEach(function(e){if("stamp"!==e&&"$taroTimestamp"!==e){var r,o=n[e],i="string"==typeof o&&(null===(r=o.match(/^storage\.(\w+)$/))||void 0===r?void 0:r[1]);if(!o||o==="".concat(void 0))return;try{var a;t[e]=o&&(i?null===(a=Ve.getStorageSync(i))||void 0===a?void 0:a._data:decodeURIComponent(o).trim())}catch(e){console.error(e)}i&&Ve.removeStorageSync(i)}});var r=null===n||void 0===n?void 0:n.__pid;if(r){var o,i,a=null===Qe||void 0===Qe||null===(o=Qe.state)||void 0===o||null===(i=o.get)||void 0===i?void 0:i.call(o,r);a&&Object.keys(a).forEach(function(e){var n,r=a[e],o="string"==typeof r&&(null===(n=r.match(/^storage\.(\w+)$/))||void 0===n?void 0:n[1]);if(void 0!==r&&r!=="".concat(void 0)&&"object"!==d(r)){try{var i;t[e]=o?null===(i=Ve.getStorageSync(o))||void 0===i?void 0:i._data:decodeURIComponent("".concat(r)).trim()}catch(e){console.error(e)}o&&Ve.removeStorageSync(o)}})}return t},query:function(){var e=jt.params();return Object.keys(e).map(function(t){return"".concat(t,"=").concat(encodeURIComponent(e[t]))}).join("&")}},Ct=jt,Et={container:"with-viewer_container_B8Ru1",icon:"with-viewer_icon_rgBqL",text:"with-viewer_text_BlerQ",btn:"with-viewer_btn_SkLTO"},St={offline:"https://storage.360buyimg.com/jxfe/ppms/c/202402/07/a98cb72b-b0d9-4163-9061-da7542545763.png",error:"https://storage.360buyimg.com/jxfe/ppms/c/202402/07/37b85352-2edb-495d-ad5c-a3363bb36cc8.png"},Tt=Ae.createContext(void 0),Nt=function(e){return function(t){var n=(0,H.useRef)(0),r=s((0,H.useState)(),2),o=r[0],i=r[1],a=(0,H.useMemo)(function(){return{switch:function(e,t,r){var o=(n.current||0)>3;i({type:e,img:St[e],hideBtn:!!r,message:o?"网络走失了，请稍后再试吧":t||"出错了，刷新试试",button:o?"返回上一页":"重新加载",onClick:function(){if(o){var e=Ct.params();Ct.back({native:"1"===e.clientSource})}else n.current=n.current+1,i(void 0)}})}}},[]);return(0,Oe.jsxs)(Tt.Provider,{value:a,children:[!o&&(0,Oe.jsx)(e,h({},t)),o&&(0,Oe.jsxs)(ee.View,{className:Et.container,children:[(0,Oe.jsx)(ee.Image,{mode:"aspectFit",className:Et.icon,src:o.img}),(0,Oe.jsx)(ee.View,{className:Et.text,children:o.message}),o.hideBtn?null:(0,Oe.jsx)(ee.Button,{className:Et.btn,onClick:o.onClick,children:o.button})]})]})}},Pt={apiInParams:g(void 0),freebieInfo:g(void 0),selectedPromotion:g(void 0),currentTab:g(void 0),isTabClick:g(!1)},Ot=function(e){return x(Pt[e])},It={container:"loading_container_rTqAc",loading:"loading_loading_aGTjb"},At=Ae.createContext({loading:function(){return null}}),Lt={useLoading:function(){var e=(0,H.useContext)(At);return(0,H.useMemo)(function(){return e.loading},[e])},withLoading:function(e){return function(t){var n=(0,H.useRef)(null),r=(0,H.useRef)(0),o=(0,H.useMemo)(function(){return{loading:function(e){var t;r.current=r.current+(e?1:-1),null!==(t=n.current)&&void 0!==t&&t.style&&(n.current.style.display=r.current>0?"flex":"none")}}},[]);return(0,Oe.jsxs)(At.Provider,{value:o,children:[(0,Oe.jsx)(e,h({},t)),(0,Oe.jsx)(ee.CustomWrapper,{children:(0,Oe.jsx)(ee.View,{className:It.container,style:{display:"none"},ref:n})})]})}}},Rt=o(367).navigator,Vt=o(367).window,Dt={isApp:function(e,t){return t=t||Rt.userAgent,"wx"===e?t.match(/micromessenger/i)&&!t.match(/miniprogram/i):"qq"===e?/qq\//i.test(t):"jd"===e?/^jdapp/i.test(t):"mp"===e&&(t.match(/micromessenger/i)&&t.match(/miniprogram/i)||"miniprogram"===Vt.__wxjs_environment)},isAndroid:function(e){return e=e||Rt.userAgent,/android/i.test(e)&&!U(e)},isIOS:U,getVersion:function(e){var t=new RegExp("(iPhone|android);(\\d*\\.\\d*\\.\\d*;)","g");e=e||Rt.userAgent;var n=t.exec(e),r="";return n&&n.length>0&&(r=n[0].split(";")[1]),r}},qt=o(367).window;Dt.isApp;var Mt=function(e){var t=function(e,t){var n=(65535&e)+(65535&t),r=(e>>16)+(t>>16)+(n>>16);return r<<16|65535&n},n=function(e,t){return e>>>t|e<<32-t},r=function(e,t){return e>>>t},o=function(e,t,n){return e&t^~e&n},i=function(e,t,n){return e&t^e&n^t&n},a=function(e){return n(e,2)^n(e,13)^n(e,22)},c=function(e){return n(e,6)^n(e,11)^n(e,25)},u=function(e){return n(e,7)^n(e,18)^r(e,3)},l=function(e){return n(e,17)^n(e,19)^r(e,10)},s=function(e){e=e.replace(/\r\n/g,"\n");for(var t="",n=0;n<e.length;n++){var r=e.charCodeAt(n);r<128?t+=String.fromCharCode(r):r>127&&r<2048?(t+=String.fromCharCode(r>>6|192),t+=String.fromCharCode(63&r|128)):(t+=String.fromCharCode(r>>12|224),t+=String.fromCharCode(r>>6&63|128),t+=String.fromCharCode(63&r|128))}return t}(e);return function(e){for(var t="0123456789abcdef",n="",r=0;r<4*e.length;r++)n+=t.charAt(e[r>>2]>>8*(3-r%4)+4&15)+t.charAt(e[r>>2]>>8*(3-r%4)&15);return n}(function(e,n){var r=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],s=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],d=new Array(64);e[n>>5]|=128<<24-n%32,e[15+(n+64>>9<<4)]=n;for(var f=0;f<e.length;f+=16){for(var p=s[0],v=s[1],m=s[2],h=s[3],g=s[4],_=s[5],b=s[6],y=s[7],w=0;w<64;w++){d[w]=w<16?e[w+f]:t(t(t(l(d[w-2]),d[w-7]),u(d[w-15])),d[w-16]);var x=t(t(t(t(y,c(g)),o(g,_,b)),r[w]),d[w]),k=t(a(p),i(p,v,m));y=b,b=_,_=g,g=t(h,x),h=m,m=v,v=p,p=t(x,k)}s[0]=t(p,s[0]),s[1]=t(v,s[1]),s[2]=t(m,s[2]),s[3]=t(h,s[3]),s[4]=t(g,s[4]),s[5]=t(_,s[5]),s[6]=t(b,s[6]),s[7]=t(y,s[7])}return s}(function(e){for(var t=[],n=0;n<8*e.length;n+=8)t[n>>5]|=(255&e.charCodeAt(n/8))<<24-n%32;return t}(s),8*s.length))},Bt=o(367).window,Ft={getGiaAndFinger:function(){return W.apply(this,arguments)},fasten:function(){var e=R(A().mark(function e(t){var n,r,o,i,a;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(r={cartGiveaway:"b45a6"}[t.functionId],(o=null===(n=Qe.libs)||void 0===n?void 0:n.ParamsSign)&&r){e.next=4;break}return e.abrupt("return",t);case 4:return e.prev=4,e.next=7,new o({appId:r,debug:!1}).sign({functionId:t.functionId,appid:t.appid,client:t.client,clientVersion:t.clientVersion,t:t.t,body:t.body&&Mt(t.body)});case 7:i=e.sent,a=i.h5st,t.h5st=a,e.next=15;break;case 12:e.prev=12,e.t0=e.catch(4),console.error(e.t0);case 15:return e.abrupt("return",t);case 16:case"end":return e.stop()}},e,null,[[4,12]])}));return function(t){return e.apply(this,arguments)}}()},Ut=function(){var e,t=function(){var e=R(A().mark(function e(t){var n,r,o,i,a,c,u,l,s,d,f,p,v;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return r=Dt.getVersion(),e.next=3,(0,Re.getSystemInfo)();case 3:return o=e.sent,i=o.platform,a=o.version,c=o.system,u=o.screenWidth,l=o.screenHeight,s=o.wifiEnabled,d=o.brand,f=o.model,p=o.language,v=o.SDKVersion,e.abrupt("return",{client:i,clientVersion:(Dt.isApp("jd")?r:a)||Xe.version,osVersion:c,screen:"".concat(null!==l&&void 0!==l?l:"","*").concat(null!==u&&void 0!==u?u:""),networkType:s,d_brand:d,d_model:f,lang:p,sdkVersion:v,xAPIScval2:(null===(n=Ve.getApp())||void 0===n?void 0:n.appType)||t.appType||"wx"});case 15:case"end":return e.stop()}},e)}));return function(t){return e.apply(this,arguments)}}();return function(){var n=R(A().mark(function n(r){return A().wrap(function(n){for(;;)switch(n.prev=n.next){case 0:if(e){n.next=11;break}return n.prev=1,n.next=4,t(r);case 4:e=n.sent,n.next=11;break;case 7:n.prev=7,n.t0=n.catch(1),e={},console.error(n.t0);case 11:return n.abrupt("return",e);case 12:case"end":return n.stop()}},n,null,[[1,7]])}));return function(e){return n.apply(this,arguments)}}()}(),Gt={getFreebie:function(e){return function(){var t=R(A().mark(function t(n){var r,o,i,a,c,u,l,s,d,f,p,v;return A().wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,Ze.getAll().catch(function(){return{}});case 2:a=t.sent,c=null===(r=e.chain)||void 0===r?void 0:r.mock,u=a.wxapp_openid||a.open_id,l=u,t.t0=Ve.getStorageSync("_we_tk")||Ve.getStorageSync("tk")||a.cd_eid,t.next=16;break;case 10:if(t.t1=a.cd_eid,t.t1){t.next=15;break}return t.next=14,Ft.getGiaAndFinger();case 14:t.t1=t.sent.jsToken;case 15:t.t0=t.t1;case 16:return s=t.t0,t.next=19,Ut(a);case 19:return d=t.sent,f=h(h({appid:Xe.appid,t:Date.now(),uuid:l,loginType:Xe.loginType},d),{},{openudid:u,"x-api-eid-token":s,area:(null===n||void 0===n?void 0:n.area)||"",functionId:e.functionId,body:n}),t.next=23,Ft.fasten(h(h({},f),{},{body:JSON.stringify(f.body)}));case 23:return p=t.sent,v=c?Promise.resolve(c(n)):new Promise(function(e,t){(0,Re.request)({method:"POST",timeout:15e3,credentials:"include",header:{"content-type":"application/x-www-form-urlencoded",cookie:Object.keys(a).map(function(e){return"".concat(e,"=").concat(encodeURIComponent(a[e]))}).join(";")},url:"".concat(Xe.baseURL,"/client.action"),data:h({},p),success:function(n){var r,o,i,a,c;"4000"!==(null===n||void 0===n||null===(r=n.data)||void 0===r?void 0:r.code)?"0"===(null===n||void 0===n||null===(o=n.data)||void 0===o?void 0:o.code)?void 0!==(null===n||void 0===n||null===(i=n.data)||void 0===i?void 0:i.result)?null!==n&&void 0!==n&&null!==(a=n.data)&&void 0!==a&&null!==(a=a.result)&&void 0!==a&&a.errorCode?t({message:"response error code:".concat(n.data.errorCode," reason:").concat(n.data.errorReason),response:n}):e(null===n||void 0===n||null===(c=n.data)||void 0===c?void 0:c.result):t({message:"empty response result",response:n}):t({message:"response fail code:".concat(n.data.code," echo:").concat(n.data.echo),response:n}):G()},fail:function(e){t(null===e||void 0===e?void 0:e.errMsg)}}).catch(function(e){console.log("request err",e)})}),t.abrupt("return",v.then(null===(o=e.chain)||void 0===o?void 0:o.then).catch(null===(i=e.chain)||void 0===i?void 0:i.catch));case 26:case"end":return t.stop()}},t)}));return function(e){return t.apply(this,arguments)}}()}({functionId:"cartGiveaway",umps:[1],chain:{then:function(e){return new Promise(function(t){t(e)})}}})},Jt={},zt=function(){Jt={}},Wt=function(e){var t=e||{},n=t.ladderPrice,r=t.pageNum,o=void 0===r?1:r;return console.log(Jt,n,"-------"),n&&Jt[n]&&o<=Jt[n].pageNum?Promise.resolve(Jt[n]):Gt.getFreebie(h({},e)).then(function(e){var t;if(console.log(e,"请求接口返回数据"),e&&null!==(t=e.groupTabs)&&void 0!==t&&t.length){var r,o,i;if(n)return Jt[n]=h(h({},e),{},{giftList:[].concat(F((null===(o=Jt[n])||void 0===o?void 0:o.giftList)||[]),F(e.giftList||[])),hasNext:(null===e||void 0===e||null===(i=e.giftList)||void 0===i?void 0:i.length)>=20,isError:!1}),Promise.resolve(Jt[n]);var a,c=e.groupTabs.find(function(e){return"1"===e.checkType});return null!==c&&void 0!==c&&c.ladderPrice?(Jt[null===c||void 0===c?void 0:c.ladderPrice]=h(h({},e),{},{giftList:e.giftList||[],hasNext:(null===e||void 0===e||null===(a=e.giftList)||void 0===a?void 0:a.length)>=20,isError:!1}),Promise.resolve(Jt[null===c||void 0===c?void 0:c.ladderPrice])):Promise.resolve(h(h({},e),{},{giftList:e.giftList||[],hasNext:(null===e||void 0===e||null===(r=e.giftList)||void 0===r?void 0:r.length)>=20,isError:!1}))}}).catch(function(e){return console.log("接口请求异常",e,Jt,n),n&&Jt[n]?(Jt[n]=h(h({},Jt[n]),{},{isError:!0}),Promise.resolve(h(h({},Jt[n]),{},{isError:!0}))):Promise.reject(e)})},Yt=o(942),Qt=o.n(Yt),Zt=o(517),$t=o.n(Zt),Ht=function(e){return wx.getStorage?new Promise(function(t,n){wx.getStorage({key:e,success:function(e){t(e.data)},fail:function(e){n(e)}})}):Promise.reject("wx.getStorage api not found")},Xt=o(367).document,Kt=(o(367).window,o(367).navigator,function(){var e=R(A().mark(function e(){var t,n,r,o,i,a,c,u;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.next=7;break;case 4:return(n=Xt.cookie.split("; ")).forEach(function(e){var n=e.split("=");t[n[0]]=t[n[1]]}),e.abrupt("return",t);case 7:return e.next=9,Ht("cookies");case 9:if(r=e.sent,o=r._expire,i=r._data,!(o<=Date.now())){e.next=14;break}throw new Error("cookies expire");case 14:for(c in a={},i)("session"===(u=i[c]).expires||new Date(u.expires)>new Date)&&(a[c]=u.value);return e.abrupt("return",a);case 17:case"end":return e.stop()}},e)}))}(),Object.freeze({__proto__:null,getRoot:function(e){var t=Xt.getElementsByTagName("root"),n=function(){if(e)for(var n=e.parentElement;n;){for(var r=0;r<t.length;r++)if(t[r]===n)return t[r];n=n.parentElement}return t[t.length-1]}();if(n){for(var r,o=0;o<n.children.length;o++){var i=n.children[o];if("root"===i.getAttribute("root")){r=i;break}}return r||((r=Xt.createElement("custom-wrapper")).setAttribute("root","root"),n.appendChild(r)),r}}})),en=o(367).document,tn={button:"plato-comp-button-button",block:"plato-comp-button-block"},nn=["children","className","block"],rn=ee.Button,on=X().forwardRef(function(e,t){var n=e.children,r=e.className,o=e.block,i=D(e,nn);return X().createElement(rn,Y({className:Qt()(tn.button,o&&tn.block,r)},i,{ref:t}),n)}),an=X().createContext({value:[],onChange:function(){return null}});(function(e){var t=s((0,H.useState)(e.value||[]),2),n=t[0],r=t[1],o=(0,H.useRef)({onChange:e.onChange});o.current.onChange=e.onChange,(0,H.useEffect)(function(){e.value&&r(e.value)},[e.value]);var i=(0,H.useMemo)(function(){return{value:n,onChange:function(e,t,n){var i,a;!1!==(null===(i=(a=o.current).onChange)||void 0===i?void 0:i.call(a,e,t,n))&&r(e)}}},[n]);return X().createElement(an.Provider,{value:i},e.children)}).Option=function(e){var t=(0,H.useContext)(an),n=t.value,r=t.onChange,o=(0,H.useRef)({});o.current.children=e.children,o.current.handleChange=(0,H.useCallback)(function(t){if(t!==n.includes(e.value)){var o=t?[].concat(F(n),[e.value]):n.filter(function(t){return t!==e.value});null===r||void 0===r||r(o,e.value,t)}},[n,r,e.value]);var i=(0,H.useCallback)(function(e){var t,n;null===(t=(n=o.current).handleChange)||void 0===t||t.call(n,e)},[]),a=n.includes(e.value);return(0,H.useMemo)(function(){return o.current.children?X().cloneElement(X().Children.only(o.current.children),{checked:a,onChange:i}):null},[a,i])};var cn={root:"plato-comp-float-layout-root",overlay:"plato-comp-float-layout-overlay",container:"plato-comp-float-layout-container",header:"plato-comp-float-layout-header",title:"plato-comp-float-layout-title",close:"plato-comp-float-layout-close",back:"plato-comp-float-layout-back",help:"plato-comp-float-layout-help",body:"plato-comp-float-layout-body",active:"plato-comp-float-layout-active"},un=function(e){var t=e.children,n=e.className,r=e.title,o=e.isOpened,i=e.isCatchMove,a=void 0!==i&&i,c=e.onClose,u=e.onBack,l=e.help,d=e.height,f=e.isShowClose,p=void 0===f||f,m=e.isShowBack,h=void 0!==m&&m,g=e.container,_=e.position,b=e.zIndex,y=(0,H.useRef)({}),w=(0,H.useRef)(null),x=s((0,H.useState)(!1),2),k=x[0],j=x[1],C=s((0,H.useState)(g),2),E=C[0],S=C[1];(0,H.useEffect)(function(){if(k){var e=y.current;return function(){var t;return null===(t=e.onClose)||void 0===t?void 0:t.call(e)}}},[k]),(0,H.useEffect)(function(){y.current.onBack=u}),(0,H.useEffect)(function(){S(function(e){return e||Kt.getRoot(w.current)})},[]),(0,H.useEffect)(function(){setTimeout(function(){return j(o)},100)},[o]);var T=(0,H.useCallback)(function(){y.current.onClose=c,j(!1)},[c]),N=(0,H.useCallback)(function(){var e,t;null===(e=(t=y.current).onBack)||void 0===e||e.call(t)},[]),P=Qt()(cn.root,v({},cn.active,k),n);return X().createElement(X().Fragment,null,X().createElement(Cn,{ref:w}),E&&$t().createPortal(X().createElement(Cn,{className:P,onTouchMove:function(e){return e.stopPropagation()},catchMove:a,style:{position:_,zIndex:b}},X().createElement(Cn,{onClick:T,className:cn.overlay}),X().createElement(Cn,{className:cn.container,style:{height:d}},r?X().createElement(Cn,{className:cn.header},h&&X().createElement(Cn,{className:cn.back,onClick:N},"返回"),"string"==typeof r?X().createElement(yn,{className:cn.title},r):r,p&&X().createElement(Cn,{className:cn.close,onClick:T}),l&&X().createElement(Cn,{className:cn.help,onClick:l.onClick},l.label)):null,X().createElement(Cn,{className:cn.body},t))),E))},ln=!1;un.create=function(e){if(!ln){ln=!0,setTimeout(function(){ln=!1},300);var t=e.container||Kt.getRoot();if(!t)throw new Error("create float-layout error: root element does not exists");var n=en.createElement("view");t.appendChild(n);var r=function(){$t().unmountComponentAtNode(n)&&n.parentNode&&n.parentNode.removeChild(n)};return setTimeout(function(){$t().render(X().createElement(un,Y({},e,{isOpened:!0,onClose:function(){var t;r(),null===(t=e.onClose)||void 0===t||t.call(e)}}),e.children),n)}),{destroy:r}}};var sn=un,dn={root:"plato-comp-modal-root",header:"plato-comp-modal-header",body:"plato-comp-modal-body",content:"plato-comp-modal-content",footer:"plato-comp-modal-footer",confirm:"plato-comp-modal-confirm",cancel:"plato-comp-modal-cancel",modal:"plato-comp-modal-modal",overlay:"plato-comp-modal-overlay",container:"plato-comp-modal-container",active:"plato-comp-modal-active"},fn=function(e){var t=e.children,n=e.className,r=e.closeOnClickOverlay,o=void 0===r||r,i=e.isOpened,a=e.onClose,c=(0,H.useRef)({}),u=s((0,H.useState)(!1),2),l=u[0],d=u[1];(0,H.useEffect)(function(){if(l){var e=c.current;return function(){var t;return null===(t=e.onClose)||void 0===t?void 0:t.call(e)}}},[l]),(0,H.useEffect)(function(){setTimeout(function(){return d(i)},0)},[i]);var f=(0,H.useCallback)(function(){o&&(c.current.onClose=a,d(!1))},[o,a]),p=Qt()(dn.modal,v({},dn.active,l),n);return X().createElement(Cn,{onTouchMove:function(e){return e.stopPropagation()},className:p},X().createElement(Cn,{className:dn.overlay,onClick:f}),X().createElement(Cn,{className:dn.container},t))},pn=!1;fn.create=function(e){if(!pn){pn=!0,setTimeout(function(){pn=!1},300);var t=Kt.getRoot();if(!t)throw new Error("create modal error: root element does not exists");var n=en.createElement("view");t.appendChild(n);var r=function(){$t().unmountComponentAtNode(n)&&n.parentNode&&n.parentNode.removeChild(n)},o=function(){var t;r(),null===(t=e.onClose)||void 0===t||t.call(e)};return setTimeout(function(){$t().render(X().createElement(vn,Y({},e,{onClose:o}),e.children),n)}),{destroy:r}}};var vn=function(e){var t=e.children,n=e.title,r=e.content,o=e.confirmText,i=e.cancelText,a=e.closeOnClickOverlay,c=e.onConfirm,u=e.onCancel,l=e.onClose,d=s((0,H.useState)(!1),2),f=d[0],p=d[1],v=(0,H.useRef)(!1),m=(0,H.useCallback)(function(){if(!v.current){v.current=!0;var e=null===c||void 0===c?void 0:c();if(!1!==e){if(!0!==e&&void 0!==e&&null!==e&&void 0!==e&&e.then)return p(!0),void(null===e||void 0===e||e.then(function(){null===l||void 0===l||l(),v.current=!1},function(e){console.error(e),p(!1),v.current=!1}));null===l||void 0===l||l(),v.current=!1}else v.current=!0}},[c,l]),h=(0,H.useCallback)(function(){null===l||void 0===l||l(),null===u||void 0===u||u()},[u,l]);return X().createElement(fn,{isOpened:!0,closeOnClickOverlay:a,onClose:l},t||X().createElement(Cn,{className:dn.root},X().createElement(Cn,{className:dn.header},n),X().createElement(Cn,{className:dn.body},"string"==typeof r?X().createElement(Cn,{className:dn.content},r):r),X().createElement(Cn,{className:dn.footer},i&&X().createElement(on,{className:dn.cancel,onClick:h},i),o&&X().createElement(on,{className:dn.confirm,onClick:m,loading:f,disabled:f},o))))},mn={button:"plato-comp-radio-button",checked:"plato-comp-radio-checked"},hn=X().createContext({value:void 0,onChange:function(){return null}}),gn=function(e){var t=s((0,H.useState)(e.defaultValue),2),n=t[0],r=t[1],o=(0,H.useRef)({onChange:e.onChange});(0,H.useEffect)(function(){o.current.onChange=e.onChange},[e.onChange]),(0,H.useEffect)(function(){r(e.value)},[e.value]);var i=(0,H.useMemo)(function(){return{onChange:function(){var e=R(A().mark(function e(t){var n,i;return A().wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,null===(n=(i=o.current).onChange)||void 0===n?void 0:n.call(i,t);case 2:if(e.t0=e.sent,!1===e.t0){e.next=5;break}r(t);case 5:case"end":return e.stop()}},e)}));return function(t){return e.apply(this,arguments)}}(),value:n}},[n]);return X().createElement(hn.Provider,{value:i},e.children)};gn.Button=function(e){var t=(0,H.useContext)(hn),n=t.value,r=t.onChange,o=(0,H.useCallback)(function(){var t;null===e||void 0===e||null===(t=e.onClick)||void 0===t||t.call(e),!e.disabled&&e.value&&r(e.value)},[e,r]),i=Qt()(mn.button,n===e.value&&mn.checked,e.className);return X().createElement(on,{onClick:o,style:e.style,className:i,disabled:e.disabled},e.children)},gn.Option=function(e){var t=(0,H.useContext)(hn),n=t.value,r=t.onChange,o=(0,H.useCallback)(function(){e.value&&r(e.value)},[r,e.value]);return e.children?X().cloneElement(X().Children.only(e.children),{checked:n===e.value,onChange:o}):null};var _n=["children"],bn=ee.Text,yn=X().forwardRef(function(e,t){var n=e.children,r=D(e,_n);return X().createElement(bn,Y({ref:t},r),n)}),wn={toast:"plato-comp-toast-toast",overlay:"plato-comp-toast-overlay",body:"plato-comp-toast-body",info:"plato-comp-toast-info"},xn=function(e){var t=e.isOpened,n=void 0!==t&&t,r=e.customStyle,o=e.className,i=e.text,a=e.hasMask,c=e.duration,u=void 0===c?2e3:c,l=e.onClick,d=e.onClose,f=(0,H.useRef)({}),p=s((0,H.useState)(!1),2),v=p[0],m=p[1];return(0,H.useEffect)(function(){f.current.onClose=d},[d]),(0,H.useEffect)(function(){n&&m(!0)},[n,u]),(0,H.useEffect)(function(){if(v&&!(u<=0)){var e=setTimeout(function(){m(!1)},u);return function(){return clearTimeout(e)}}},[v,u]),(0,H.useEffect)(function(){if(v){var e=f.current;return function(){var t;return null===(t=e.onClose)||void 0===t?void 0:t.call(e)}}},[v]),v?X().createElement(Cn,{className:Qt()(wn.toast,o)},a&&X().createElement(Cn,{className:wn.overlay}),X().createElement(Cn,{className:wn.body,style:r,onClick:function(e){if(l)return l(e);m(!1)}},X().createElement(Cn,{className:wn.info},i))):null};xn.create=function(e){var t=Kt.getRoot();if(!t)throw new Error("create modal error: root element does not exists");var n=en.createElement("view");t.appendChild(n);var r=function(){var t,r=$t().unmountComponentAtNode(n);r&&n.parentNode&&n.parentNode.removeChild(n),null===(t=e.onClose)||void 0===t||t.call(e)};return $t().render(X().createElement(Cn,{className:wn.toast},X().createElement(xn,Y({isOpened:!0},e,{onClose:r}))),n),{destroy:r}};var kn=["children"],jn=ee.View,Cn=X().forwardRef(function(e,t){var n=e.children,r=D(e,kn);return X().createElement(jn,Y({},r,{ref:t}),n)}),En={weapp_tab_container:"tab_weapp_tab_container_QYtZu",gift_tab_scroll:"tab_gift_tab_scroll_odfTx",weapp_container:"tab_weapp_container_w1V2W",tab_container:"tab_tab_container_HciEP",tab_item:"tab_tab_item_Gaus6",tab_item_default:"tab_tab_item_default_BkKnt",tab_item_active:"tab_tab_item_active_UOBLR"},Sn={throttle:function(e,t,n){var r=!0,o=!1;if(!Z(e))throw new TypeError("Expected a function");return Q(n)&&(r="leading"in n?!!n.leading:r,o="trailing"in n?!!n.trailing:o),$(e,t,{leading:r,maxWait:t,trailing:o})},debounce:$},Tn={scroll_container:"scroll-view_scroll_container_VV172"},Nn=function(e){var t=(0,H.useRef)(0),n=e||{},r=n.children,o=n.onScrollToBottom,i=n.offsetBottom,a=void 0===i?50:i,c=s((0,H.useState)(!1),2),u=c[0],l=c[1],d=(0,H.useMemo)(function(){return Sn.throttle(function(){u||(o&&o(),l(!0))},300,{leading:!0,trailing:!1})},[o,u]);return(0,H.useEffect)(function(){l(!1)},[r]),(0,H.useEffect)(function(){t.current=null!==e&&void 0!==e&&e.scrollTop||0===(null===e||void 0===e?void 0:e.scrollTop)?null===e||void 0===e?void 0:e.scrollTop:t.current},[null===e||void 0===e?void 0:e.scrollTop]),(0,Oe.jsx)(ee.ScrollView,h(h({scrollY:!0,className:Tn.scroll_container,scrollAnchoring:!0,enhanced:!0,bounces:!1},e),{},{lowerThreshold:a,onScrollToLower:d,scrollTop:t.current,onScroll:function(e){t.current=e.detail.scrollTop},children:r}))},Pn=function(e){var t=(0,H.useRef)(),n=e.tabList,r=e.activeTab,o=e.handleTab,i=s((0,H.useState)(),2),a=i[0],c=i[1];(0,H.useEffect)(function(){if(r){var e=[];t.current&&function t(n){"custom-wrapper"===n.nodeName&&e.push(n),n.parentNode&&t(n.parentNode)}(t.current),setTimeout(function(){if(null!==e&&void 0!==e&&e.length){for(var t=Ve.Current.$freebieScope,n=e.length-1;n>=0;n--){var o,i,a;t=null===(o=t)||void 0===o||null===(i=(a=o).selectComponent)||void 0===i?void 0:i.call(a,"#".concat(e[n].uid))}var u=Ve.createSelectorQuery().in(t);u.select("#gift_tab_container").boundingClientRect(),u.select("#tab_".concat(r.ladderPrice)).boundingClientRect(),u.exec(function(e){if(2===(null===e||void 0===e?void 0:e.length)){var t=e[0],n=e[1];c(n.left-(t.width-n.width)/2)}})}},100)}},[r]);var u=Sn.throttle(function(e){e.ladderPrice!==(null===r||void 0===r?void 0:r.ladderPrice)&&o(e),console.log("当前选中的tab数据=====>",e)},150,{leading:!0,trailing:!1});if(!n.length)return null;return(0,Oe.jsx)(ee.View,{className:En.weapp_tab_container,children:(0,Oe.jsx)(Nn,{scrollLeft:a,scrollX:!0,scrollY:!1,showScrollbar:!1,scrollWithAnimation:!0,className:En.gift_tab_scroll,children:(0,Oe.jsx)(ee.View,{className:En.weapp_container,id:"gift_tab_container",ref:t,style:{justifyContent:n.length<=3?"center":"flex-start"},children:n.map(function(e,t){var n=e.name,o=e.ladderPrice;return(0,Oe.jsx)(ee.View,{id:"tab_".concat(o),className:"".concat(En.tab_item," ").concat(r.ladderPrice===o?En.tab_item_active:En.tab_item_default),onClick:function(){return u(e)},children:n},o)})})})})},On=o(367).document,In={getRoot:function(e){var t=function(){var t=On.getElementsByTagName("root");if(e){for(var n=("parentElement"in e&&e.parentElement);n;){for(var r=0;r<t.length;r++){var o=t[r];if(o===n)return o}n=n.parentElement}for(var i=0;i<t.length;i++){var a,c=t[i];if((null===(a=c.ctx||c.__page)||void 0===a?void 0:a.$taroPath)===e.$taroPath)return c}}return t[t.length-1]}();if(t){for(var n,r=0;r<t.children.length;r++){var o=t.children[r];if("root"===o.getAttribute("root")){n=o;break}}return n||((n=On.createElement("custom-wrapper")).setAttribute("root","root"),t.appendChild(n)),n}},loading:function(e){try{var t=In.getRoot(e);if(!t)return{destory:function(){}};var n=function(){var e=t.getElementsByClassName("loading")[0];if(e)return e;var n=On.createElement("view");return n.setAttribute("class","loading"),n.setAttribute("data-count","0"),t.appendChild(n),n}();return n.dataset&&(n.dataset.count="".concat(parseInt(n.dataset.count||"0",10)+1)),{destory:function(){setTimeout(function(){n.dataset&&(n.dataset.count="".concat(parseInt(n.dataset.count||"1",10)-1),"0"!==n.dataset.count)||n.remove()},100)}}}catch(e){return{destory:function(){}}}}},An=In,Ln={toast:"toast_toast_I6fYR",overlay:"toast_overlay_NeUAu",body:"toast_body_Ke4k5",info:"toast_info_tIQdb"},Rn=o(367).document,Vn=function(e){var t=e.isOpened,n=void 0!==t&&t,r=e.customStyle,o=e.className,i=e.text,a=e.hasMask,c=e.duration,u=void 0===c?2e3:c,l=e.onClick,d=e.onClose,f=(0,H.useRef)({}),p=s((0,H.useState)(!1),2),v=p[0],m=p[1];return(0,H.useEffect)(function(){f.current.onClose=d},[d]),(0,H.useEffect)(function(){n&&m(!0)},[n,u]),(0,H.useEffect)(function(){if(v&&!(u<=0)){var e=setTimeout(function(){m(!1)},u);return function(){return clearTimeout(e)}}},[v,u]),(0,H.useEffect)(function(){if(v){var e=f.current;return function(){var t;return null===(t=e.onClose)||void 0===t?void 0:t.call(e)}}},[v]),v?(0,Oe.jsxs)(ee.View,{className:Qt()(Ln.toast,o),children:[a&&(0,Oe.jsx)(ee.View,{className:Ln.overlay}),(0,Oe.jsx)(ee.View,{className:Ln.body,style:r,onClick:function(e){if(l)return l(e);m(!1)},children:(0,Oe.jsx)(ee.View,{className:Ln.info,children:i})})]}):null};Vn.create=function(e){var t=An.getRoot();if(t){var n=Rn.createElement("view");t.appendChild(n);var r=(0,Zt.createRoot)(n),o=function(){var o;r.unmount(),t.removeChild(n),null===(o=e.onClose)||void 0===o||o.call(e)},i=function(){var t;o(),null===(t=e.onClose)||void 0===t||t.call(e)};return r.render((0,Oe.jsx)(ee.View,{className:Ln.toast,children:(0,Oe.jsx)(Vn,h(h({isOpened:!0},e),{},{onClose:i}))})),{destroy:o}}console.error("create toast error: root element does not exists")};var Dn=Vn,qn=function(e){return y(Pt[e])},Mn={card:"gift-card_card_fQe70",gift_img_container:"gift-card_gift_img_container_igu4I",gift_img:"gift-card_gift_img_qEcux",gift_img_mask:"gift-card_gift_img_mask_kPg_0",none_mask:"gift-card_none_mask_mbOPM",main_info:"gift-card_main_info_H1HgC",main_info_top:"gift-card_main_info_top_qmMDw",gift_title:"gift-card_gift_title_us8wy",gift_desc:"gift-card_gift_desc_AINEq",gift_coupon:"gift-card_gift_coupon_ts9mX",coupon_left:"gift-card_coupon_left_vYlXU",coupon_right:"gift-card_coupon_right_vb0PZ",coupon_right_text:"gift-card_coupon_right_text_yi9i8",price_container:"gift-card_price_container_WWbne",price_red:"gift-card_price_red_JkHJQ",small:"gift-card_small_hqQt6",price_num:"gift-card_price_num_gdgPb",price_line:"gift-card_price_line_FoQbB",checkbox:"gift-card_checkbox_O0PKB",checkbox_default:"gift-card_checkbox_default_l_dYZ",checkbox_checked:"gift-card_checkbox_checked_eveyJ",checkbox_disable:"gift-card_checkbox_disable_xFcds"},Bn=function(e){var t=mt().point,n=qn("apiInParams"),r=qn("freebieInfo"),o=qn("currentTab"),i=s(Ot("selectedPromotion"),2),a=i[0],c=i[1],u=(r||{}).imageDomin,l=void 0===u?"//m.360buyimg.com/mobilecms/s192x192_":u,d=e.data,f=d.name,p=d.imagePath,v=d.guidePrice,m=d.jdPrice,g=d.wareDescs,_=d.couponInfo,b=void 0===_?"":_,y=d.stockCode,w=d.isCanCheck,x=d.id,k=d.toast,j=b.split("｜"),C=Sn.throttle(function(){var e={promo_add_page_source:null===n||void 0===n?void 0:n.scenes,tab_name:(null===o||void 0===o?void 0:o.name)||-100,skuid:x,clientSource:null===n||void 0===n?void 0:n.clientSource};t("promo_gift_popup_product",{eparam:e}),"1"!==(null===n||void 0===n?void 0:n.clientSource)||"1"!==(null===n||void 0===n?void 0:n.scenes)&&"2"!==(null===n||void 0===n?void 0:n.scenes)||setTimeout(function(){J(x)},null!==Dt&&void 0!==Dt&&Dt.isIOS()?500:150)},700,{leading:!0,trailing:!1}),E=Sn.throttle(function(t){t.stopPropagation(),"0"===w&&"0"===y&&k&&Dn.create({text:k}),"0"!==w&&"1"!==y&&c((null===a||void 0===a?void 0:a.id)!==e.data.id?h(h({},e.data),{},{position:e.position}):void 0)},180,{leading:!0,trailing:!1});return(0,Oe.jsxs)(ee.View,{className:Mn.card,onClick:C,children:[(0,Oe.jsx)(ee.View,{className:Mn.checkbox,onClick:E,children:(0,Oe.jsx)(ee.View,{className:(null===a||void 0===a?void 0:a.id)===x?Mn.checkbox_checked:"0"===w||"1"===y?Mn.checkbox_disable:Mn.checkbox_default})}),(0,Oe.jsxs)(ee.View,{className:Mn.gift_img_container,children:[(0,Oe.jsx)(ee.Image,{className:Mn.gift_img,src:p?"".concat(l).concat(p):"https://img10.360buyimg.com/img/jfs/t1/122876/40/44182/1102/660a2a19Fc73b03d0/2583f4954998562b.png"}),(0,Oe.jsx)(ee.View,{className:Mn.gift_img_mask}),"1"===y?(0,Oe.jsx)(ee.View,{className:Mn.none_mask,children:"无货"}):null]}),(0,Oe.jsxs)(ee.View,{className:Mn.main_info,style:{opacity:"1"===y?"60%":"1"},children:[(0,Oe.jsxs)(ee.View,{className:Mn.main_info_top,children:[(0,Oe.jsx)(ee.View,{className:Mn.gift_title,children:f}),null!==g&&void 0!==g&&g.length?(0,Oe.jsx)(ee.View,{className:Mn.gift_desc,children:null!==g&&void 0!==g&&g.length?g.join(" | "):""}):null,j.length&&b?(0,Oe.jsxs)(ee.View,{className:Mn.gift_coupon,children:[(0,Oe.jsx)(ee.View,{className:Mn.coupon_left,children:j[0]}),(0,Oe.jsx)(ee.View,{className:Mn.coupon_right,children:(0,Oe.jsx)(ee.View,{className:Mn.coupon_right_text,children:j[1]||""})})]}):null]}),(0,Oe.jsxs)(ee.View,{className:Mn.price_container,children:[(0,Oe.jsxs)(ee.View,{className:Mn.price_red,children:[(0,Oe.jsx)(ee.Text,{className:Mn.small,children:"¥"}),(0,Oe.jsx)(ee.Text,{className:Mn.price_num,children:(v||"0.00").split(".")[0]}),(0,Oe.jsxs)(ee.Text,{className:Mn.small,children:[".",(v||"0.00").split(".")[1]||"00"]})]}),m?(0,Oe.jsxs)(ee.Text,{className:Mn.price_line,children:["¥",m]}):null]})]})]})},Fn=o(367).window,Un=function(e,t){try{Fn.XWebView&&Fn.XWebView.callNative("JDCoreGeneralWebviewPlugin",e,JSON.stringify(t||{}),"giftPopupJDCoreGeneralWebviewPluginCallback","1"),Fn.giftPopupJDCoreGeneralWebviewPluginCallback=function(e){return console.log(e,"原生返回的结果"),Promise.resolve(e)}}catch(e){console.log("与原生通信异常",e)}},Gn=function(){return(0,H.useContext)(Tt)},Jn={freebie_main_container:"index_freebie_main_container_RBQas",freebie_container:"index_freebie_container_o7XDi",tab_position:"index_tab_position_O9pPP",freebie_list:"index_freebie_list_R9RTH",load_error:"index_load_error_HL6rQ",load_error_img:"index_load_error_img_LsCrv",load_error_text:"index_load_error_text_x36bL",no_more_text:"index_no_more_text_A3Tje",container:"index_container_Pu_vA",icon:"index_icon_Ppxy9",text:"index_text_oJZqs",btn:"index_btn_KTBjq",selected_name:"index_selected_name_L5C4J",footer:"index_footer_jRcSa",left_btn:"index_left_btn_ZbhOB",right_btn:"index_right_btn_dZoIG",freebie_popup_header:"index_freebie_popup_header_yd6kP",freebie_popup_title:"index_freebie_popup_title_zkAXj",freebie_popup_close:"index_freebie_popup_close_pV3g2"},zn=o(367).window,Wn=Lt.useLoading,Yn=Nt(function(e){var t,n,r,o,i,a,c=e.closeAndCallBack,u=Wn(),l=Gn(),d=mt().point,f=qn("apiInParams"),p=s(Ot("freebieInfo"),2),v=p[0],m=p[1],g=s(Ot("selectedPromotion"),2),_=g[0],b=g[1],y=s((0,H.useState)(1),2),w=y[0],x=y[1],k=s(Ot("currentTab"),2),j=k[0],C=k[1],E=s((0,H.useState)(-1),2),S=E[0],T=E[1],N=s((0,H.useState)(!0),2),P=N[0],O=N[1],I=s(Ot("isTabClick"),2),A=I[0],L=I[1],R=function(e,t){if(f){var n=((null===v||void 0===v?void 0:v.giftList)||[]).map(function(e){return e.id}),r=h({pageNum:e,ladderPrice:t,pageSize:20,commonFilterSkus:!A&&n||[]},f);u(!0),Wt(h({},r)).then(function(e){var t,n,r;if(u(!1),L(!1),console.log("组件最终获取到的tab及列表数据=====>",e),(null!==e&&void 0!==e&&e.giftList||null!==e&&void 0!==e&&e.groupTabs)&&(0!==(null===e||void 0===e||null===(t=e.giftList)||void 0===t?void 0:t.length)||0!==(null===(n=e.groupTabs)||void 0===n?void 0:n.length))||null===l||void 0===l||l.switch("offline","赠品已经被领光了~",!0),e){if(m(e),x((null===e||void 0===e?void 0:e.pageNum)||1),null!==e&&void 0!==e&&e.giftList&&!_&&P){O(!1);var o=e.giftList.findIndex(function(e){return"1"===e.checkType});o>-1&&b(h(h({},e.giftList[o]),{},{position:o+1}))}if(null!==e&&void 0!==e&&null!==(r=e.groupTabs)&&void 0!==r&&r.length){var i=e.groupTabs.find(function(e){return"1"===e.checkType});C(i)}-1===S&&T(1)}}).catch(function(e){u(!1),L(!1),console.log(e,"接口异常"),null===l||void 0===l||l.switch("offline","系统繁忙，请重新加载页面~")})}};(0,H.useEffect)(function(){if(1===S){var e,t={promo_add_page_source:null===f||void 0===f?void 0:f.scenes,clientSource:null===f||void 0===f?void 0:f.clientSource,tab_name:(null===j||void 0===j?void 0:j.name)||-100,tab_amount:null===v||void 0===v||null===(e=v.groupTabs)||void 0===e?void 0:e.length};d("promo_gift_popup_expo",{eparam:t}),T(2)}},[S,f,null===j||void 0===j?void 0:j.name,v,d]),(0,H.useEffect)(function(){console.log("currentPageNum, currentTab.ladderPrice变化",w,j,null===j||void 0===j?void 0:j.ladderPrice),R(w,null===j||void 0===j?void 0:j.ladderPrice)},[w,null===j||void 0===j?void 0:j.ladderPrice]);var V=Sn.throttle(function(){console.log("触底了"),null!==v&&void 0!==v&&v.hasNext&&x(w+1)},300,{leading:!0,trailing:!1}),D=function(e){var t,n=null===v||void 0===v||null===(t=v.groupTabs)||void 0===t?void 0:t.find(function(e){return parseInt(null===e||void 0===e?void 0:e.ladderPrice,10)===parseInt((null===f||void 0===f?void 0:f.selectedLadderPrice)||"",10)}),r={promo_add_page_source:null===f||void 0===f?void 0:f.scenes,clientSource:null===f||void 0===f?void 0:f.clientSource,tab_name:(null===n||void 0===n?void 0:n.name)||"-100",button_name:e,skuid:(null===f||void 0===f?void 0:f.selectedGift)||"-100",index:"1"};d("promo_gift_popup_general_btn",{eparam:r})},q=function(e){console.log("H5给容器回传的数据=====>",e),setTimeout(function(){var t,n;Un("closeDialog",e),null===(t=zn)||void 0===t||null===(t=t.parent)||void 0===t||null===(n=t.postMessage)||void 0===n||n.call(t,e,"*"),null===c||void 0===c||c(e)},200)},M=function(){var e,t,n={type:"close",promotionId:null===f||void 0===f?void 0:f.promotionId,theGifts:[],extFlag:(null===f||void 0===f?void 0:f.extFlag)||{sip:"1"}};Un("closeDialog",n),null===(e=zn)||void 0===e||null===(e=e.parent)||void 0===e||null===(t=e.postMessage)||void 0===t||t.call(e,n,"*"),null===c||void 0===c||c(n)},B=Sn.throttle(function(){D("放弃赠品");var e={type:null!==f&&void 0!==f&&f.selectedGift?"cartRemove":"close",promotionId:null===f||void 0===f?void 0:f.promotionId,theGifts:null!==f&&void 0!==f&&f.selectedGift?[{Id:null===f||void 0===f?void 0:f.selectedGift,num:1}]:[],extFlag:(null===f||void 0===f?void 0:f.extFlag)||{sip:"1"}};q(e)},700,{leading:!0,trailing:!1}),F=Sn.throttle(function(){if(_){var e={promo_add_page_source:null===f||void 0===f?void 0:f.scenes,clientSource:null===f||void 0===f?void 0:f.clientSource,tab_name:(null===j||void 0===j?void 0:j.name)||"-100",button_name:"确定",skuid:(null===_||void 0===_?void 0:_.id)||"-100",index:null===_||void 0===_?void 0:_.position};d("promo_gift_popup_general_btn",{eparam:e});var t={type:_&&_.id!==(null===f||void 0===f?void 0:f.selectedGift)?"cartAdd":"close",promotionId:null===f||void 0===f?void 0:f.promotionId,theGifts:(null===_||void 0===_?void 0:_.id)!==(null===f||void 0===f?void 0:f.selectedGift)?[{Id:_.id,num:1}]:[],extFlag:(null===f||void 0===f?void 0:f.extFlag)||{sip:"1"}};q(t)}},700,{leading:!0,trailing:!1}),U=function(){D("去凑单"),setTimeout(function(){"1"===(null===f||void 0===f?void 0:f.scenes)?z(null===f||void 0===f?void 0:f.promotionId,null===v||void 0===v?void 0:v.coudanLink):M()},150)};return(0,Oe.jsxs)(ee.View,{className:Jn.freebie_container,style:{backgroundColor:"#F6F6F6"},children:[e.isDIYLayout?null:(0,Oe.jsxs)(ee.View,{className:Jn.freebie_popup_header,children:[(0,Oe.jsx)(ee.Text,{className:Jn.freebie_popup_title,children:"选择赠品"}),(0,Oe.jsx)(ee.View,{className:Jn.freebie_popup_close,onClick:null===e||void 0===e?void 0:e.onClose})]}),v&&null!==v&&void 0!==v&&null!==(t=v.groupTabs)&&void 0!==t&&t.length&&v.groupTabs.length>1&&j?(0,Oe.jsx)(ee.View,{className:Jn.tab_position,children:(0,Oe.jsx)(Pn,{tabList:v.groupTabs,handleTab:function(e){var t;C(e),x(1),L(!0);var n={promo_add_page_source:null===f||void 0===f?void 0:f.scenes,clientSource:null===f||void 0===f?void 0:f.clientSource,tab_name:e.name,tab_amount:null===v||void 0===v||null===(t=v.groupTabs)||void 0===t?void 0:t.length};d("promo_gift_popup_tab",{eparam:n})},activeTab:j})}):null,(0,Oe.jsx)(ee.View,{className:Jn.freebie_list,children:(0,Oe.jsxs)(Nn,{onScrollToBottom:V,scrollTop:A&&0,children:[null!==v&&void 0!==v&&null!==(n=v.giftList)&&void 0!==n&&n.length&&!A?v.giftList.map(function(e,t){return(0,Oe.jsx)(Bn,{data:e,position:t+1},"gift_".concat(t))}):0!==(null===v||void 0===v||null===(r=v.giftList)||void 0===r?void 0:r.length)||A?null:(0,Oe.jsxs)(ee.View,{className:Jn.container,children:[(0,Oe.jsx)(ee.Image,{mode:"aspectFit",className:Jn.icon,src:"https://storage.360buyimg.com/jxfe/ppms/c/202402/07/a98cb72b-b0d9-4163-9061-da7542545763.png"}),(0,Oe.jsx)(ee.View,{className:Jn.text,children:"赠品已经被领光了~"})]}),null!==v&&void 0!==v&&null!==(o=v.giftList)&&void 0!==o&&o.length&&null!==v&&void 0!==v&&v.isError&&!A?(0,Oe.jsxs)(ee.View,{className:Jn.load_error,children:[(0,Oe.jsx)(ee.Image,{className:Jn.load_error_img,src:"https://img20.360buyimg.com/img/jfs/t1/178480/20/44074/320/6606aa92F710bcdd4/836cd47c3c513403.png"}),(0,Oe.jsx)(ee.View,{className:Jn.load_error_text,children:"加载失败，上滑重新加载"})]}):null,null===v||void 0===v||null===(i=v.giftList)||void 0===i||!i.length||v.hasNext||A?null:(0,Oe.jsx)(ee.View,{className:Jn.no_more_text,children:"- 以上为全部赠品 -"})]})}),(0,Oe.jsx)(ee.View,{children:_?(0,Oe.jsxs)(ee.View,{className:Jn.selected_name,children:["已选赠品：",_.name]}):null}),v&&null!==(a=v.groupTabs)&&void 0!==a&&a.length?(0,Oe.jsxs)(ee.View,{className:Jn.footer,style:Dt.isAndroid()?{paddingBottom:"16px"}:{},children:["1"===(null===f||void 0===f?void 0:f.scenes)||"2"===(null===f||void 0===f?void 0:f.scenes)?(0,Oe.jsx)(ee.View,{className:Jn.left_btn,onClick:function(){return B()},children:"放弃赠品"}):null,"0"===(null===j||void 0===j?void 0:j.isCanCheck)?(0,Oe.jsx)(ee.View,{className:Jn.right_btn,onClick:function(){return U()},children:"去凑单"}):(0,Oe.jsx)(ee.View,{className:Jn.right_btn,onClick:function(){return F()},style:{opacity:_?"1":"0.6"},children:"确定"})]}):null]})}),Qn=function(e){return e.isDIYLayout?(0,Oe.jsx)(Yn,h({},e)):(0,Oe.jsx)(sn,h(h({},e),{},{zIndex:1001,position:"fixed",children:(0,Oe.jsx)(Yn,h({},e))}))},Zn=o(367).window,$n=ht(Ie(it(Nt(Lt.withLoading(ct(function(e){var t=e.popupInitParams,n=e.isOpened,r=e.popupCallback,o=e.isDIYLayout,i=s(Ot("apiInParams"),2),a=i[0],c=i[1],u=s((0,H.useState)(!1),2),l=u[0],d=u[1];(0,H.useEffect)(function(){Ve.Current.$freebieScope=e.$scope},[e]),(0,H.useEffect)(function(){var e,t,n={type:"opened"};null===r||void 0===r||r(n),null===(e=Zn)||void 0===e||null===(e=e.parent)||void 0===e||null===(t=e.postMessage)||void 0===t||t.call(e,n,"*")},[r]),(0,H.useEffect)(function(){var e=t||Ct.params();console.log("赠品组件接收到的参数=====>",e),e&&c(e)},[c,t]),(0,H.useEffect)(function(){o||d(n)},[n,o]),(0,H.useEffect)(function(){zt()},[l]);var f=function(e){null===r||void 0===r||r(e),o||d(!1)};return a?(0,Oe.jsx)(ee.View,{className:Jn.freebie_main_container,id:"gift_main_container",children:(l||o)&&(0,Oe.jsx)(Qn,{isDIYLayout:o,isOpened:o||l,closeAndCallBack:f,isShowClose:!0,onClose:function(){var e={type:"close",promotionId:null===a||void 0===a?void 0:a.promotionId,theGifts:[],extFlag:(null===a||void 0===a?void 0:a.extFlag)||{sip:"1"}};f(e)}})}):null}))))))},212:function(e,t,n){require("@plato/tarojs/platform-runtime");var r=require("@plato/tarojs/framework-runtime"),o=n(412),i=n(517),a=n.n(i),c=n(440).A,u={styleIsolation:"shared",navigationBarTitleText:"选择赠品"};Component((0,r.createNativeComponentConfig)(c,o,a(),u))},412:function(e){e.exports=require("@plato/tarojs/react")},517:function(e){e.exports=require("@plato/tarojs/react-dom")},367:function(e){e.exports=require("@plato/tarojs/runtime")},125:function(e){e.exports=require("@plato/tarojs/taro")},738:function(e){function n(r){return e.exports=n="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return void 0===e?"undefined":t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":void 0===e?"undefined":t(e)},e.exports.__esModule=!0,e.exports.default=e.exports,n(r)}e.exports=n,e.exports.__esModule=!0,e.exports.default=e.exports},311:function(e,t,n){var r=n(738).default;n(367);var o=function(e){return e&&"object"===r(e)&&"default"in e?e:{default:e}}(n(125)),i={exports:{}};!function(e){var t=o.default.default,n=Object.assign({},t),r=new n.Link(function(e){return t.request(e.requestParams)});n.request=r.request.bind(r),n.addInterceptor=r.addInterceptor.bind(r),n.cleanInterceptors=r.cleanInterceptors.bind(r),n.eventCenter=new n.Events,n.initAppInfo=function(e){"function"==typeof n.getAppInfo&&(n.getAppInfo=function(){return e})},e.exports=n,e.exports.default=e.exports}(i);var a=i.exports;e.exports=a},942:function(e,n){var r,o;!function(){function i(){for(var e="",t=0;t<arguments.length;t++){var n=arguments[t];n&&(e=c(e,a(n)))}return e}function a(e){if("string"==typeof e||"number"==typeof e)return e;if("object"!==(void 0===e?"undefined":t(e)))return"";if(Array.isArray(e))return i.apply(null,e);if(e.toString!==Object.prototype.toString&&!e.toString.toString().includes("[native code]"))return e.toString();var n="";for(var r in e)u.call(e,r)&&e[r]&&(n=c(n,r));return n}function c(e,t){return t?e?e+" "+t:e+t:e}var u={}.hasOwnProperty;e.exports?(i.default=i,e.exports=i):(r=[],void 0===(o=function(){return i}.apply(n,r))||(e.exports=o))}()}},function(e){var t=function(t){return e(e.s=t)};e.O(0,[907],function(){return t(212)}),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/components/freebie/pages/index/index.js'});require("pages/components/freebie/pages/index/index.js");