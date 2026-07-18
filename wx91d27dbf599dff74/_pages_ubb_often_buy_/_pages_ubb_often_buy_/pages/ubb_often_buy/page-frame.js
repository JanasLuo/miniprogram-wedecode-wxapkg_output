var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/ubb_often_buy/components/ubb_often_buy',{"component":true,"usingComponents":{"ubb-often-buy":"plugin://wxa5bf5ee667d91626/ubb-often-buy"}});var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();var __pluginFrameStartTime_wxa5bf5ee667d91626__ = Date.now();var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __mainPageFrameReady__ = __globalThis.__mainPageFrameReady__ || function(){}; var __webviewId__ = __webviewId__; var __wxAppCode__= __wxAppCode__ || {}; var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0}; ;if(typeof publishDomainComponents==='function')publishDomainComponents({"plugin://wxa5bf5ee667d91626/ubb-feed":"plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed","plugin://wxa5bf5ee667d91626/ubb-often-buy":"plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy","plugin://wxa5bf5ee667d91626/ubb-feed-page":"plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed",});;(function(){/*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx_wxa5bf5ee667d91626=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx_wxa5bf5ee667d91626:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _gv( )
{if( typeof( window.__webview_engine_version__) == 'undefined' ) return 0.0;
return window.__webview_engine_version__;}
function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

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
var z=__WXML_GLOBAL__.ops_set.$gwx_wxa5bf5ee667d91626 || [];
function gz$gwx_wxa5bf5ee667d91626_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'feedItem']],[3,'feedType']],[1,'1']])
Z([3,'none'])
Z([[7],[3,'handleJumpToUrl']])
Z([3,'handleProductClick'])
Z([3,'ubb-feed-prod-card'])
Z([3,'ubb-feed-prod-img-container'])
Z([[6],[[7],[3,'feedDataDetail']],[3,'returnBeanNum']])
Z([3,'ubb-feed-prod-img-left-corner'])
Z([3,'ubb-feed-prod-img-left-corner-text'])
Z([a,[3,'最高返'],[[6],[[7],[3,'feedDataDetail']],[3,'returnBeanNum']],[3,'京豆']])
Z([3,'ubb-feed-prod-img-left-corner-img'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/108022/22/17210/1037/61617e21E7dbd1f86/288537aae1cd4157.png'])
Z([3,'商品图片'])
Z([3,'ubb-feed-prod-img'])
Z([3,'heightFix'])
Z([a,[3,'https://img12.360buyimg.com/n2/s372x372_'],[[6],[[7],[3,'feedDataDetail']],[3,'imageUrl']],[3,'!q60.webp']])
Z([1,true])
Z([3,'ubb-feed-card-bottom'])
Z([3,'ubb-feed-card-title'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'goodsLabel']]],[[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'goodsLabel']],[3,'url']]])
Z([3,'ubb-feed-title-labels'])
Z(z[14])
Z([[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'goodsLabel']],[3,'url']])
Z([a,[3,'color:'],[[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'title']],[3,'color']]])
Z([a,[[6],[[7],[3,'feedDataDetail']],[3,'title']]])
Z([[2,'&&'],[[6],[[7],[3,'feedDataDetail']],[3,'tags']],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'tags']],[3,'length']]])
Z([3,'ubb-feed-prod-tags-container'])
Z([3,'tagItem'])
Z([[6],[[7],[3,'feedDataDetail']],[3,'tags']])
Z([3,'index'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'tagItem']],[3,'type']],[1,'first-gift']],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,5]],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,6]]],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,7]]]])
Z([a,[3,'ubb-feed-product-tags ubb-feed-first-gift '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,6]],[1,'ubb-feed-new_tags_style6'],[1,'']]])
Z([3,'ubb-feed-first-gift-name'])
Z([a,[[6],[[7],[3,'tagItem']],[3,'name']]])
Z([a,[3,'ubb-feed-product-tags '],z[31][2],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'feedItem']],[3,'styleType']],[1,5]],[[2,'!'],[[6],[[7],[3,'tagItem']],[3,'icon']]]],[1,'ubb-feed-new-tag'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'tagItem']],[3,'icon']],[1,'ubb-feed-icon-tag'],[1,'']]])
Z([[6],[[7],[3,'tagItem']],[3,'icon']])
Z(z[14])
Z(z[35])
Z([a,z[33][1]])
Z([[6],[[7],[3,'feedDataDetail']],[3,'subsidyPrice']])
Z([3,'ubb-feed-prod-subsidy'])
Z([3,'ubb-feed-prod-subsidy-pri'])
Z([a,[[6],[[7],[3,'feedDataDetail']],[3,'subsidyPrice']],[3,'元']])
Z([3,'ubb-feed-card-row'])
Z([3,'ubb-feed-card-money'])
Z([[6],[[7],[3,'feedDataDetail']],[3,'deductionPrice']])
Z([3,'ubb-feed-deduction-price'])
Z([3,'ubb-feed-deduction-price-text'])
Z([3,'预计京豆抵后价'])
Z([3,'ubb-feed-normal-price-1'])
Z([3,'￥'])
Z([3,'ubb-feed-normal-price-2'])
Z([a,[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[7],[3,'feedDataDetail']],[3,'deductionPrice']]],[1,'split']]],[1,0]]])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[7],[3,'feedDataDetail']],[3,'deductionPrice']]],[1,'split']]],[1,1]])
Z(z[49])
Z([a,[3,'.'],[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[7],[3,'feedDataDetail']],[3,'deductionPrice']]],[1,'split']]],[1,1]]])
Z([[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'handPrice']])
Z(z[46])
Z(z[47])
Z([3,'预估到手价'])
Z(z[49])
Z(z[50])
Z(z[51])
Z([a,[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'handPrice']]],[1,'split']]],[1,0]]])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'handPrice']]],[1,'split']]],[1,1]])
Z(z[49])
Z([a,z[55][1],[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'handPrice']]],[1,'split']]],[1,1]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'jdPrice']],[[2,'!'],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']]]])
Z([3,'ubb-feed-normal-price'])
Z(z[49])
Z(z[50])
Z(z[51])
Z([a,[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'jdPrice']]],[1,'split']]],[1,0]]])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'jdPrice']]],[1,'split']]],[1,1]])
Z(z[49])
Z([a,z[55][1],[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'jdPrice']]],[1,'split']]],[1,1]]])
Z([[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']])
Z([a,[3,'ubb-feed-price-text-color-'],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityType']]])
Z([a,z[23][1],[[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'identityPrice']],[3,'color']]])
Z([3,'ubb-feed-price-text-font-24'])
Z(z[50])
Z([3,'ubb-feed-price-text-font-32'])
Z([a,[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']]],[1,'split']]],[1,0]]])
Z([[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']]],[1,'split']]],[1,1]])
Z(z[79])
Z([a,z[55][1],[[6],[[12],[[6],[[7],[3,'wxs']],[3,'formatValue']],[[5],[[5],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'priceInfo']],[3,'identityPrice']]],[1,'split']]],[1,1]]])
Z([[6],[[6],[[6],[[7],[3,'feedDataDetail']],[3,'attrMap']],[3,'identityPrice']],[3,'url']])
Z([3,'ubb-feed-identity-type-img'])
Z(z[14])
Z(z[86])
Z([[6],[[7],[3,'feedDataDetail']],[3,'reBeanTimes']])
Z([3,'ubb-feed-re-bean-bei'])
Z([3,'ubb-feed-re-bean-bei-text'])
Z([3,'品牌会员用户专享'])
Z([3,'ubb-feed-re-bean-bei-num'])
Z([a,[[6],[[7],[3,'feedDataDetail']],[3,'reBeanTimes']],[3,'倍返豆']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_1
}
function gz$gwx_wxa5bf5ee667d91626_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>='],[[7],[3,'listLen']],[1,10]])
Z([3,'ub-feed-container'])
Z([3,'ubb-left-item'])
Z([3,'product0'])
Z([[7],[3,'leftList']])
Z([3,'index'])
Z([a,[3,'ubb-feed-item-'],[[6],[[7],[3,'product0']],[3,'feedId']]])
Z([[7],[3,'product0']])
Z([[7],[3,'productDetailPath']])
Z(z[7])
Z([[7],[3,'unionMidPath']])
Z([3,'ubb-right-item'])
Z([3,'product1'])
Z([[7],[3,'rightList']])
Z(z[5])
Z([a,z[6][1],[[6],[[7],[3,'product1']],[3,'feedId']]])
Z([[7],[3,'product1']])
Z(z[8])
Z(z[16])
Z(z[10])
Z([3,'ub-feed-bottom'])
Z([[7],[3,'showLoading']])
Z([3,'ubb-feed-loading'])
Z([[2,'!'],[[7],[3,'hasNext']]])
Z([3,'ubb-feed-no-data'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_2
}
function gz$gwx_wxa5bf5ee667d91626_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'dialogTips']],[3,'length']],[1,0]])
Z([3,'ubb-often-buy-close-dialog'])
Z([3,'ubb-often-buy-center-area'])
Z([3,'item'])
Z([[7],[3,'dialogTips']])
Z([3,'index'])
Z([3,'ubb-often-buy-bottom-text'])
Z([a,[[7],[3,'item']]])
Z([3,'ubb-often-buy-btn-area'])
Z([3,'handleCancel'])
Z([3,'ubb-often-buy-cancel-btn'])
Z([3,'我再想想'])
Z([3,'handleConfirm'])
Z([3,'ubb-often-buy-confirm-btn'])
Z([3,'立即关闭'])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_3
}
function gz$gwx_wxa5bf5ee667d91626_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'none'])
Z([a,[[7],[3,'productDetailPath']],[3,'?sku\x3d'],[[6],[[7],[3,'productData']],[3,'sku']],[3,'\x26wareId\x3d'],[[6],[[7],[3,'productData']],[3,'sku']],[3,'\x26ct_ptag\x3d'],[[7],[3,'ptag']]])
Z([a,[3,'ubb-often-buy-product-item '],[[2,'?:'],[[2,'==='],[[7],[3,'productNum']],[1,3]],[1,'ubb-often-buy-product-item-3'],[1,'']]])
Z([3,'ubb-often-buy-product-img-container'])
Z([3,'商品图片'])
Z([a,[3,'ubb-often-buy-product-img '],z[2][2]])
Z([3,'widthFix'])
Z([a,[3,'https://img12.360buyimg.com/n2/s372x372_'],[[6],[[7],[3,'productData']],[3,'imgUrl']]])
Z([3,'ubb-often-buy-product-corner'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'productData']],[3,'skuType']],[1,2]],[1,'常购店铺'],[[2,'+'],[[2,'+'],[1,'已买'],[[6],[[7],[3,'productData']],[3,'buyCount']]],[1,'次']]]])
Z([a,[3,'ubb-often-buy-product-rights '],[[2,'?:'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']],[1,'ubb-often-buy-product-rights-red'],[1,'']]])
Z([[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']])
Z([3,'ubb-often-buy-product-rights-text'])
Z([a,[3,'已降价'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]])
Z([[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]],[[2,'>'],[[6],[[7],[3,'promoTagDetArr']],[3,'length']],[1,0]]])
Z(z[12])
Z([a,[[6],[[7],[3,'promoTagDetArr']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]],[[2,'==='],[[6],[[7],[3,'promoTagDetArr']],[3,'length']],[1,0]]],[[2,'>'],[[6],[[7],[3,'promoTagArr']],[3,'length']],[1,0]]])
Z(z[12])
Z([a,[[6],[[7],[3,'promoTagArr']],[1,0]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'priceAmount']]],[[2,'==='],[[6],[[7],[3,'promoTagDetArr']],[3,'length']],[1,0]]],[[2,'==='],[[6],[[7],[3,'promoTagArr']],[3,'length']],[1,0]]],[[6],[[7],[3,'productData']],[3,'goodRate']]])
Z(z[12])
Z([a,[3,'好评率'],[[6],[[7],[3,'productData']],[3,'goodRate']]])
Z([3,'ubb-often-buy-product-bottom'])
Z([[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'jdPrice']])
Z([3,'ubb-often-buy-product-price'])
Z([3,'ubb-often-buy-product-price-24'])
Z([3,'¥'])
Z([3,'ubb-often-buy-product-price-32'])
Z([a,[[6],[[7],[3,'jdPriceArr']],[1,0]]])
Z(z[26])
Z([a,[[2,'?:'],[[6],[[7],[3,'jdPriceArr']],[1,1]],[[2,'+'],[1,'.'],[[6],[[7],[3,'jdPriceArr']],[1,1]]],[1,'.00']]])
Z([[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'handPrice']])
Z([3,'ubb-often-buy-product-sub-price'])
Z([a,[[6],[[6],[[7],[3,'productData']],[3,'priceInfo']],[3,'handPrice']],[3,'\n                ']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_4
}
function gz$gwx_wxa5bf5ee667d91626_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5)return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5
__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[7],[3,'listLen']],[1,3]],[[7],[3,'isShow']]])
Z([3,'ubb-often-buy-container'])
Z([[2,'?:'],[[6],[[7],[3,'floorData']],[3,'bgLink']],[[2,'+'],[[2,'+'],[1,'background-image: url('],[[6],[[7],[3,'floorData']],[3,'bgLink']]],[1,')']],[1,'']])
Z([3,'ubb-often-buy-floor-title-container'])
Z([3,'ubb-often-buy-title-left-area'])
Z([3,'none'])
Z([[7],[3,'h5Url']])
Z([3,'handleLandPage'])
Z([3,'ubb-often-buy-floor-title'])
Z([3,'ubb-often-buy-floor-title-text'])
Z([a,[[6],[[7],[3,'floorData']],[3,'title']]])
Z([3,'箭头'])
Z([3,'ubb-often-buy-floor-title-img'])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/214481/18/17794/990/6267cae7E37da27e9/5b606fbcfa9921ac.png'])
Z([3,'ubb-often-buy-floor-sub-title-text'])
Z([a,[[6],[[7],[3,'floorData']],[3,'rspDesc']]])
Z([3,'handleShowCloseDialog'])
Z([3,'ubb-often-buy-floor-close-btn'])
Z([3,'ubb-often-buy-item-container'])
Z([3,'product'])
Z([[7],[3,'list']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,10]])
Z([3,'handleProductClick'])
Z([a,[3,'ubb-often-buy-item ubb-often-buy-item-'],[[6],[[7],[3,'product']],[3,'sku']]])
Z([[7],[3,'product']])
Z([[7],[3,'businessId']])
Z([[7],[3,'productDetailPath']])
Z([[7],[3,'floorData']])
Z(z[25])
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'reportManager']])
Z([[7],[3,'showCloseDialog']])
Z([3,'ubb-often-buy-close-dialog-container'])
Z(z[16])
Z([3,'handleHideFloor'])
Z(z[26])
Z(z[28])
Z([[7],[3,'dialogTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5);return __WXML_GLOBAL__.ops_cached.$gwx_wxa5bf5ee667d91626_5
}
__WXML_GLOBAL__.ops_set.$gwx_wxa5bf5ee667d91626=z;
__WXML_GLOBAL__.ops_init.$gwx_wxa5bf5ee667d91626=true;
var nv_require=function(){var nnm={"p_./utils/format.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./components/ubb-feed/components/productItem/product-item.wxml']={};
f_['./components/ubb-feed/components/productItem/product-item.wxml']['wxs'] =f_['./utils/format.wxs'] || nv_require("p_./utils/format.wxs");
f_['./components/ubb-feed/components/productItem/product-item.wxml']['wxs']();

f_['./utils/format.wxs'] = nv_require("p_./utils/format.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_formatValue(nv_value,nv_type){if (typeof nv_value === 'string'){if (nv_value.nv_match('¥')){var nv_reg = nv_getRegExp('¥','g');nv_value = nv_value.nv_replace(nv_reg,'')}};var nv_result = nv_value;switch(nv_type){case 'price':nv_result = Number(nv_value);if (nv_result < 10000){nv_result = nv_result.nv_toFixed(2)} else {nv_result = (nv_result / 10000).nv_toFixed(1) + '万'};break;case 'sold':nv_result = Number(nv_value);if (nv_result >= 10000){nv_result = (nv_result / 10000).nv_toFixed(1) + '万'};break;case 'commission':nv_result = Number(nv_value);if (nv_result < 10){nv_result = nv_result.nv_toFixed(2)} else if (nv_result >= 10 && nv_result < 100){nv_result = nv_result.nv_toFixed(1)} else if (nv_result >= 100 && nv_result < 1000){nv_result = Math.nv_floor(nv_result)} else {return('999+')};break;case 'coupon':nv_result = Number(nv_value / 100);break;case 'split':nv_result = ('' + nv_result).nv_split('.');break;};return(nv_result)};nv_module.nv_exports = ({nv_formatValue:nv_formatValue,});return nv_module.nv_exports;}

var x=['./components/ubb-feed/components/productItem/product-item.wxml','./components/ubb-feed/ubb-feed.wxml','./components/ubb-often-buy/components/closeDialog/close-dialog.wxml','./components/ubb-often-buy/components/productItem/product-item.wxml','./components/ubb-often-buy/ubb-often-buy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'navigator',['hoverClass',1,'url',1],[],e,s,gg)
var oD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',5,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var hG=_n('view')
_rz(z,hG,'class',7,e,s,gg)
var oH=_n('text')
_rz(z,oH,'class',8,e,s,gg)
var cI=_oz(z,9,e,s,gg)
_(oH,cI)
_(hG,oH)
var oJ=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(hG,oJ)
_(cF,hG)
}
var lK=_mz(z,'image',['alt',12,'class',1,'mode',2,'src',3,'webp',4],[],e,s,gg)
_(fE,lK)
cF.wxXCkey=1
_(oD,fE)
var aL=_n('view')
_rz(z,aL,'class',17,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',18,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,19,e,s,gg)){xQ.wxVkey=1
var oR=_mz(z,'image',['class',20,'mode',1,'src',2],[],e,s,gg)
_(xQ,oR)
}
var fS=_n('text')
_rz(z,fS,'style',23,e,s,gg)
var cT=_oz(z,24,e,s,gg)
_(fS,cT)
_(oP,fS)
xQ.wxXCkey=1
_(aL,oP)
var tM=_v()
_(aL,tM)
if(_oz(z,25,e,s,gg)){tM.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',26,e,s,gg)
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,30,lY,oX,gg)){e2.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',31,lY,oX,gg)
var o4=_n('text')
_rz(z,o4,'class',32,lY,oX,gg)
var x5=_oz(z,33,lY,oX,gg)
_(o4,x5)
_(b3,o4)
_(e2,b3)
}
else{e2.wxVkey=2
var o6=_n('view')
_rz(z,o6,'class',34,lY,oX,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,35,lY,oX,gg)){f7.wxVkey=1
var c8=_mz(z,'image',['mode',36,'src',1],[],lY,oX,gg)
_(f7,c8)
}
var h9=_n('text')
var o0=_oz(z,38,lY,oX,gg)
_(h9,o0)
_(o6,h9)
f7.wxXCkey=1
_(e2,o6)
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,28,cW,e,s,gg,oV,'tagItem','index','index')
_(tM,hU)
}
var eN=_v()
_(aL,eN)
if(_oz(z,39,e,s,gg)){eN.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',40,e,s,gg)
var oBB=_n('view')
_rz(z,oBB,'class',41,e,s,gg)
var lCB=_oz(z,42,e,s,gg)
_(oBB,lCB)
_(cAB,oBB)
_(eN,cAB)
}
var aDB=_n('view')
_rz(z,aDB,'class',43,e,s,gg)
var tEB=_n('view')
_rz(z,tEB,'class',44,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,45,e,s,gg)){eFB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',46,e,s,gg)
var xIB=_n('text')
_rz(z,xIB,'class',47,e,s,gg)
var oJB=_oz(z,48,e,s,gg)
_(xIB,oJB)
_(bGB,xIB)
var fKB=_n('text')
_rz(z,fKB,'class',49,e,s,gg)
var cLB=_oz(z,50,e,s,gg)
_(fKB,cLB)
_(bGB,fKB)
var hMB=_n('text')
_rz(z,hMB,'class',51,e,s,gg)
var oNB=_oz(z,52,e,s,gg)
_(hMB,oNB)
_(bGB,hMB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,53,e,s,gg)){oHB.wxVkey=1
var cOB=_n('text')
_rz(z,cOB,'class',54,e,s,gg)
var oPB=_oz(z,55,e,s,gg)
_(cOB,oPB)
_(oHB,cOB)
}
oHB.wxXCkey=1
_(eFB,bGB)
}
else if(_oz(z,56,e,s,gg)){eFB.wxVkey=2
var lQB=_n('view')
_rz(z,lQB,'class',57,e,s,gg)
var tSB=_n('text')
_rz(z,tSB,'class',58,e,s,gg)
var eTB=_oz(z,59,e,s,gg)
_(tSB,eTB)
_(lQB,tSB)
var bUB=_n('text')
_rz(z,bUB,'class',60,e,s,gg)
var oVB=_oz(z,61,e,s,gg)
_(bUB,oVB)
_(lQB,bUB)
var xWB=_n('text')
_rz(z,xWB,'class',62,e,s,gg)
var oXB=_oz(z,63,e,s,gg)
_(xWB,oXB)
_(lQB,xWB)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,64,e,s,gg)){aRB.wxVkey=1
var fYB=_n('text')
_rz(z,fYB,'class',65,e,s,gg)
var cZB=_oz(z,66,e,s,gg)
_(fYB,cZB)
_(aRB,fYB)
}
aRB.wxXCkey=1
_(eFB,lQB)
}
else{eFB.wxVkey=3
var h1B=_v()
_(eFB,h1B)
if(_oz(z,67,e,s,gg)){h1B.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',68,e,s,gg)
var l5B=_n('text')
_rz(z,l5B,'class',69,e,s,gg)
var a6B=_oz(z,70,e,s,gg)
_(l5B,a6B)
_(c3B,l5B)
var t7B=_n('text')
_rz(z,t7B,'class',71,e,s,gg)
var e8B=_oz(z,72,e,s,gg)
_(t7B,e8B)
_(c3B,t7B)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,73,e,s,gg)){o4B.wxVkey=1
var b9B=_n('text')
_rz(z,b9B,'class',74,e,s,gg)
var o0B=_oz(z,75,e,s,gg)
_(b9B,o0B)
_(o4B,b9B)
}
o4B.wxXCkey=1
_(h1B,c3B)
}
var o2B=_v()
_(eFB,o2B)
if(_oz(z,76,e,s,gg)){o2B.wxVkey=1
var oBC=_mz(z,'text',['class',77,'style',1],[],e,s,gg)
var cDC=_n('text')
_rz(z,cDC,'class',79,e,s,gg)
var hEC=_oz(z,80,e,s,gg)
_(cDC,hEC)
_(oBC,cDC)
var oFC=_n('text')
_rz(z,oFC,'class',81,e,s,gg)
var cGC=_oz(z,82,e,s,gg)
_(oFC,cGC)
_(oBC,oFC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,83,e,s,gg)){fCC.wxVkey=1
var oHC=_n('text')
_rz(z,oHC,'class',84,e,s,gg)
var lIC=_oz(z,85,e,s,gg)
_(oHC,lIC)
_(fCC,oHC)
}
fCC.wxXCkey=1
_(o2B,oBC)
var xAC=_v()
_(o2B,xAC)
if(_oz(z,86,e,s,gg)){xAC.wxVkey=1
var aJC=_mz(z,'image',['class',87,'mode',1,'src',2],[],e,s,gg)
_(xAC,aJC)
}
xAC.wxXCkey=1
}
h1B.wxXCkey=1
o2B.wxXCkey=1
}
eFB.wxXCkey=1
_(aDB,tEB)
_(aL,aDB)
var bO=_v()
_(aL,bO)
if(_oz(z,90,e,s,gg)){bO.wxVkey=1
var tKC=_n('view')
_rz(z,tKC,'class',91,e,s,gg)
var eLC=_n('text')
_rz(z,eLC,'class',92,e,s,gg)
var bMC=_oz(z,93,e,s,gg)
_(eLC,bMC)
_(tKC,eLC)
var oNC=_n('text')
_rz(z,oNC,'class',94,e,s,gg)
var xOC=_oz(z,95,e,s,gg)
_(oNC,xOC)
_(tKC,oNC)
_(bO,tKC)
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
_(oD,aL)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_2()
var fQC=_v()
_(r,fQC)
if(_oz(z,0,e,s,gg)){fQC.wxVkey=1
var cRC=_n('view')
var hSC=_n('view')
_rz(z,hSC,'class',1,e,s,gg)
var oTC=_n('view')
_rz(z,oTC,'class',2,e,s,gg)
var cUC=_v()
_(oTC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'view',['class',6,'data-item',1],[],aXC,lWC,gg)
var o2C=_mz(z,'product-item',['detailPath',8,'feedData',1,'unionPath',2],[],aXC,lWC,gg)
_(b1C,o2C)
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=4
_2z(z,4,oVC,e,s,gg,cUC,'product0','index','index')
_(hSC,oTC)
var x3C=_n('view')
_rz(z,x3C,'class',11,e,s,gg)
var o4C=_v()
_(x3C,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_mz(z,'view',['class',15,'data-item',1],[],h7C,c6C,gg)
var lAD=_mz(z,'product-item',['detailPath',17,'feedData',1,'unionPath',2],[],h7C,c6C,gg)
_(o0C,lAD)
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=4
_2z(z,13,f5C,e,s,gg,o4C,'product1','index','index')
_(hSC,x3C)
_(cRC,hSC)
var aBD=_n('view')
_rz(z,aBD,'class',20,e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,21,e,s,gg)){tCD.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',22,e,s,gg)
_(tCD,bED)
}
var eDD=_v()
_(aBD,eDD)
if(_oz(z,23,e,s,gg)){eDD.wxVkey=1
var oFD=_n('view')
_rz(z,oFD,'class',24,e,s,gg)
_(eDD,oFD)
}
tCD.wxXCkey=1
eDD.wxXCkey=1
_(cRC,aBD)
_(fQC,cRC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_3()
var oHD=_v()
_(r,oHD)
if(_oz(z,0,e,s,gg)){oHD.wxVkey=1
var fID=_n('view')
_rz(z,fID,'class',1,e,s,gg)
var cJD=_n('view')
_rz(z,cJD,'class',2,e,s,gg)
var hKD=_v()
_(cJD,hKD)
var oLD=function(oND,cMD,lOD,gg){
var tQD=_n('view')
_rz(z,tQD,'class',6,oND,cMD,gg)
var eRD=_n('text')
var bSD=_oz(z,7,oND,cMD,gg)
_(eRD,bSD)
_(tQD,eRD)
_(lOD,tQD)
return lOD
}
hKD.wxXCkey=2
_2z(z,4,oLD,e,s,gg,hKD,'item','index','index')
_(fID,cJD)
var oTD=_n('view')
_rz(z,oTD,'class',8,e,s,gg)
var xUD=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var oVD=_oz(z,11,e,s,gg)
_(xUD,oVD)
_(oTD,xUD)
var fWD=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var cXD=_oz(z,14,e,s,gg)
_(fWD,cXD)
_(oTD,fWD)
_(fID,oTD)
_(oHD,fID)
}
oHD.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_4()
var oZD=_mz(z,'navigator',['hoverClass',0,'url',1],[],e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',2,e,s,gg)
var o2D=_n('view')
_rz(z,o2D,'class',3,e,s,gg)
var l3D=_mz(z,'image',['alt',4,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o2D,l3D)
var a4D=_n('text')
_rz(z,a4D,'class',8,e,s,gg)
var t5D=_oz(z,9,e,s,gg)
_(a4D,t5D)
_(o2D,a4D)
_(c1D,o2D)
var e6D=_n('view')
_rz(z,e6D,'class',10,e,s,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,11,e,s,gg)){b7D.wxVkey=1
var fAE=_n('text')
_rz(z,fAE,'class',12,e,s,gg)
var cBE=_oz(z,13,e,s,gg)
_(fAE,cBE)
_(b7D,fAE)
}
var o8D=_v()
_(e6D,o8D)
if(_oz(z,14,e,s,gg)){o8D.wxVkey=1
var hCE=_n('text')
_rz(z,hCE,'class',15,e,s,gg)
var oDE=_oz(z,16,e,s,gg)
_(hCE,oDE)
_(o8D,hCE)
}
var x9D=_v()
_(e6D,x9D)
if(_oz(z,17,e,s,gg)){x9D.wxVkey=1
var cEE=_n('text')
_rz(z,cEE,'class',18,e,s,gg)
var oFE=_oz(z,19,e,s,gg)
_(cEE,oFE)
_(x9D,cEE)
}
var o0D=_v()
_(e6D,o0D)
if(_oz(z,20,e,s,gg)){o0D.wxVkey=1
var lGE=_n('text')
_rz(z,lGE,'class',21,e,s,gg)
var aHE=_oz(z,22,e,s,gg)
_(lGE,aHE)
_(o0D,lGE)
}
b7D.wxXCkey=1
o8D.wxXCkey=1
x9D.wxXCkey=1
o0D.wxXCkey=1
_(c1D,e6D)
var tIE=_n('view')
_rz(z,tIE,'class',23,e,s,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,24,e,s,gg)){eJE.wxVkey=1
var bKE=_n('view')
var xME=_n('view')
_rz(z,xME,'class',25,e,s,gg)
var oNE=_n('text')
_rz(z,oNE,'class',26,e,s,gg)
var fOE=_oz(z,27,e,s,gg)
_(oNE,fOE)
_(xME,oNE)
var cPE=_n('text')
_rz(z,cPE,'class',28,e,s,gg)
var hQE=_oz(z,29,e,s,gg)
_(cPE,hQE)
_(xME,cPE)
var oRE=_n('text')
_rz(z,oRE,'class',30,e,s,gg)
var cSE=_oz(z,31,e,s,gg)
_(oRE,cSE)
_(xME,oRE)
_(bKE,xME)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,32,e,s,gg)){oLE.wxVkey=1
var oTE=_n('view')
_rz(z,oTE,'class',33,e,s,gg)
var lUE=_oz(z,34,e,s,gg)
_(oTE,lUE)
_(oLE,oTE)
}
oLE.wxXCkey=1
_(eJE,bKE)
}
eJE.wxXCkey=1
_(c1D,tIE)
_(oZD,c1D)
_(r,oZD)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_wxa5bf5ee667d91626_5()
var tWE=_v()
_(r,tWE)
if(_oz(z,0,e,s,gg)){tWE.wxVkey=1
var eXE=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oZE=_n('view')
_rz(z,oZE,'class',3,e,s,gg)
var x1E=_mz(z,'navigator',['class',4,'hoverClass',1,'url',2],[],e,s,gg)
var o2E=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var f3E=_n('text')
_rz(z,f3E,'class',9,e,s,gg)
var c4E=_oz(z,10,e,s,gg)
_(f3E,c4E)
_(o2E,f3E)
var h5E=_mz(z,'image',['alt',11,'class',1,'src',2],[],e,s,gg)
_(o2E,h5E)
_(x1E,o2E)
var o6E=_n('text')
_rz(z,o6E,'class',14,e,s,gg)
var c7E=_oz(z,15,e,s,gg)
_(o6E,c7E)
_(x1E,o6E)
_(oZE,x1E)
var o8E=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
_(oZE,o8E)
_(eXE,oZE)
var l9E=_n('view')
_rz(z,l9E,'class',18,e,s,gg)
var a0E=_v()
_(l9E,a0E)
var tAF=function(bCF,eBF,oDF,gg){
var oFF=_v()
_(oDF,oFF)
if(_oz(z,22,bCF,eBF,gg)){oFF.wxVkey=1
var fGF=_mz(z,'view',['bindtap',23,'class',1,'data-item',2],[],bCF,eBF,gg)
var cHF=_mz(z,'product-item',['biz',26,'detailPath',1,'floorData',2,'productItemData',3,'productListLen',4,'reportManager',5],[],bCF,eBF,gg)
_(fGF,cHF)
_(oFF,fGF)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
return oDF
}
a0E.wxXCkey=4
_2z(z,20,tAF,e,s,gg,a0E,'product','index','index')
_(eXE,l9E)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,32,e,s,gg)){bYE.wxVkey=1
var hIF=_n('view')
_rz(z,hIF,'class',33,e,s,gg)
var oJF=_mz(z,'close-dialog',['bind:toHideDialog',34,'bind:toHideFloor',1,'biz',2,'floorData',3,'tips',4],[],e,s,gg)
_(hIF,oJF)
_(bYE,hIF)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
_(tWE,eXE)
}
tWE.wxXCkey=1
tWE.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
window.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(window.__webview_engine_version__)!='undefined'&&window.__webview_engine_version__+1e-6>=0.02+1e-6&&window.__mergeData__)
{
env=window.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(window.__webview_engine_version__)=='undefined'|| window.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
return root;
}
}
}

	__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/components/productItem/product-item.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-feed/components/productItem/product-item.wxml' );
		__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-feed/ubb-feed.wxml' );
		__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/closeDialog/close-dialog.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-often-buy/components/closeDialog/close-dialog.wxml' );
		__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/productItem/product-item.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-often-buy/components/productItem/product-item.wxml' );
		__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy.wxml'] = $gwx_wxa5bf5ee667d91626( './components/ubb-often-buy/ubb-often-buy.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead([])();
__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/components/productItem/product-item.wxss'] = setCssToHead(["@font-face{font-family:JDZhengHT-Regular;font-style:normal;font-weight:400;src:url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.eot\x22);src:url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.eot?#iefix\x22) format(\x22embedded-opentype\x22),url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.woff\x22) format(\x22woff\x22),url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.ttf\x22) format(\x22truetype\x22),url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.svg#JDZhengHT\x22) format(\x22svg\x22)}\n@font-face{font-family:JDLangZhengTi;font-style:normal;font-weight:400;src:url(\x22https://storage.360buyimg.com/fonts-css/rsXhoXfOqcumsAqYCyIy.eot\x22);src:url(\x22https://storage.360buyimg.com/fonts-css/rsXhoXfOqcumsAqYCyIy.eot?#iefix\x22) format(\x22embedded-opentype\x22),url(\x22https://storage.360buyimg.com/fonts-css/rsXhoXfOqcumsAqYCyIy.woff\x22) format(\x22woff\x22),url(\x22https://storage.360buyimg.com/fonts-css/rsXhoXfOqcumsAqYCyIy.ttf\x22) format(\x22truetype\x22),url(\x22https://storage.360buyimg.com/fonts-css/rsXhoXfOqcumsAqYCyIy.svg#JDLangZhengTi\x22) format(\x22svg\x22)}\n.",[1],"ubb-feed-prod-card{background:#fff;border-radius:",[0,20],";margin-top:",[0,20],";overflow:hidden;width:",[0,345],"}\n.",[1],"ubb-feed-prod-img-container{background:url(\x22https://img12.360buyimg.com/imagetools/jfs/t1/161793/19/29882/1760/62fe1762E22e83525/49eaa2d5c1f62282.png\x22) no-repeat;background-size:100% 100%;border-radius:",[0,20]," ",[0,20]," 0 0;height:",[0,345],";overflow:hidden;position:relative;width:",[0,345],"}\n.",[1],"ubb-feed-prod-img-left-corner{-webkit-align-items:center;align-items:center;background:linear-gradient(121.99deg,#fd9d00,#fc9200 24.34506426882447%,#fb6f00 71.01825145481556%,#fa6400);border-radius:",[0,19]," ",[0,2]," ",[0,19]," ",[0,2],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,39],";-webkit-justify-content:center;justify-content:center;left:0;max-width:",[0,340],";min-width:",[0,218],";padding-left:",[0,14],";position:absolute;top:0}\n.",[1],"ubb-feed-prod-img-left-corner-text{color:#fff;display:inline-block;font-family:PingFangSC;font-size:",[0,22],";font-weight:400;line-height:",[0,22],";max-width:",[0,274],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"ubb-feed-prod-img-left-corner-img{height:",[0,43],";width:",[0,43],"}\n.",[1],"ubb-feed-prod-img{border-radius:",[0,20]," ",[0,20]," 0 0;height:",[0,345],";width:",[0,345],"}\n.",[1],"ubb-feed-card-bottom{margin:0 auto;padding-bottom:",[0,20],";width:",[0,314],"}\n.",[1],"ubb-feed-card-title{-webkit-box-orient:vertical;-webkit-line-clamp:2;display:-webkit-box;font-size:",[0,26],";line-height:",[0,37],";margin-top:",[0,18],";max-height:",[0,74],";overflow:hidden;text-align:justify-all;text-overflow:ellipsis;word-break:break-all}\n.",[1],"ubb-feed-title-labels{height:",[0,28],";margin-right:",[0,10],";vertical-align:middle}\n.",[1],"ubb-feed-prod-tags-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;font-size:",[0,18],"}\n.",[1],"ubb-feed-product-tags{background:#fff0e8;border-radius:",[0,4],";color:#ff876c;margin-right:",[0,8],";margin-top:",[0,6],";overflow:hidden;padding:",[0,1]," ",[0,4],"}\n.",[1],"ubb-feed-new-tag{background:#fff;border:",[0,1]," solid rgba(250,44,25,.5);color:#fa2c19}\n.",[1],"ubb-feed-icon-tag{border-radius:none}\n.",[1],"ubb-feed-new_tags_style6{background-color:#fff;border:",[0,1]," solid #ff8373;color:#ff8373}\n.",[1],"ubb-feed-first-gift{-webkit-align-items:center;align-items:center;background:url(\x22https://img14.360buyimg.com/imagetools/jfs/t1/116625/24/24039/3756/625948a1E59744e0d/1a5e2045d13e3ee4.png\x22) no-repeat;background-size:100% 100%;border:none;box-sizing:initial;color:#e93b3d;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-size:",[0,20],";height:",[0,24],";margin-top:",[0,6],";padding:0 ",[0,5],";vertical-align:initial;width:",[0,123],"}\n.",[1],"ubb-feed-first-gift .",[1],"ubb-feed-first-gift-name{color:#e93b3d;font-size:",[0,20],";text-indent:",[0,78],"}\n.",[1],"ubb-feed-icon-tag{background:none;border:none;border-radius:0;padding:0}\n.",[1],"ubb-feed-prod-subsidy{-webkit-align-items:center;align-items:center;background:url(\x22https://img14.360buyimg.com/imagetools/jfs/t1/116625/24/24039/3756/625948a1E59744e0d/1a5e2045d13e3ee4.png\x22) no-repeat;background-size:100% 100%;box-sizing:initial;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,24],";margin-top:",[0,6],";padding:0 ",[0,5],";width:",[0,123],"}\n.",[1],"ubb-feed-prod-subsidy-pri{color:#e93b3d;font-size:",[0,20],";text-indent:",[0,78],"}\n.",[1],"ubb-feed-normal-price{color:#f2270c;font-family:JDZhengHT-Regular;margin-top:",[0,10],"}\n.",[1],"ubb-feed-normal-price-1{font-family:JDZhengHT-Regular;font-size:",[0,24],"}\n.",[1],"ubb-feed-normal-price-2{font-family:JDZhengHT-Regular;font-size:",[0,32],"}\n.",[1],"ubb-feed-line-price{color:silver;font-size:",[0,24],";margin-left:",[0,10],";text-decoration:line-through}\n.",[1],"ubb-feed-identity-type-img{height:",[0,22],";margin-left:",[0,8],"}\n.",[1],"ubb-feed-price-text-font-24{font-family:JDZhengHT-Regular;font-size:",[0,24],"}\n.",[1],"ubb-feed-price-text-font-32{font-family:JDZhengHT-Regular;font-size:",[0,32],"}\n.",[1],"ubb-feed-price-text-color-2{color:#213884}\n.",[1],"ubb-feed-price-text-color-8{color:#e93b3d}\n.",[1],"ubb-feed-price-text-color-17{color:#ff4077}\n.",[1],"ubb-feed-price-text-color-18{color:#e93b3d}\n.",[1],"ubb-feed-price-text-jd{color:silver;font-family:JDZhengHT-Regular;font-size:",[0,24],";height:",[0,18],";line-height:",[0,18],"}\n.",[1],"ubb-feed-deduction-price{color:#e93b3d;font-family:JDZhengHT-Regular;font-weight:400}\n.",[1],"ubb-feed-deduction-price-text{font-family:PingFangSC;font-size:",[0,22],";margin-right:",[0,8],"}\n.",[1],"ubb-feed-re-bean-bei{-webkit-align-items:center;align-items:center;background:url(\x22https://img11.360buyimg.com/imagetools/jfs/t1/200820/23/10869/1257/61617e21Ed056f7f5/6b9baca32eb22696.png\x22) no-repeat;background-size:100% 100%;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:",[0,40],";-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,10],";width:",[0,314],"}\n.",[1],"ubb-feed-re-bean-bei-text{color:#e93b3d;font-size:",[0,21],";width:",[0,198],"}\n.",[1],"ubb-feed-re-bean-bei-num,.",[1],"ubb-feed-re-bean-bei-text{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-family:JDLangZhengTi;font-weight:400;height:",[0,40],";-webkit-justify-content:center;justify-content:center;line-height:22px}\n.",[1],"ubb-feed-re-bean-bei-num{color:#fff;font-size:",[0,20],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,116],"}\n",],undefined,{path:"./components/ubb-feed/components/productItem/product-item.wxss"});__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-feed/ubb-feed.wxss'] = setCssToHead([".",[1],"ub-feed-container{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-between;justify-content:space-between;margin:",[0,20]," auto;overflow:hidden;width:",[0,710],"}\n.",[1],"ubb-left-item,.",[1],"ubb-right-item{width:",[0,345],"}\n.",[1],"ub-feed-bottom{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"ubb-feed-no-data{background:url(\x22https://img12.360buyimg.com/img/s139x110_jfs/t1/88129/25/18610/3443/5e95a651E6f0febda/77f103eaf9abc5be.png\x22) no-repeat 50%;background-size:",[0,139]," ",[0,110],";box-sizing:border-box;display:block;padding:",[0,80]," 0}\n.",[1],"ubb-feed-loading,.",[1],"ubb-feed-no-data{height:",[0,110],";margin:0 auto;width:",[0,139],"}\n.",[1],"ubb-feed-loading{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;overflow:hidden}\n.",[1],"ubb-feed-loading:after{-webkit-animation:spin 1s linear infinite;animation:spin 1s linear infinite;border:",[0,4]," solid #e93b3d;border-radius:0 0 ",[0,30]," ",[0,30],";border-top:0;box-sizing:border-box;content:\x22\x22;display:inline-block;height:",[0,30],";margin-top:",[0,15],";-webkit-transform-origin:top center;transform-origin:top center;width:",[0,60],"}\n@-webkit-keyframes spin{from{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}@keyframes spin{from{-webkit-transform:rotate(0deg);transform:rotate(0deg)}\nto{-webkit-transform:rotate(1turn);transform:rotate(1turn)}\n}",],undefined,{path:"./components/ubb-feed/ubb-feed.wxss"});__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/closeDialog/close-dialog.wxss'] = setCssToHead([".",[1],"ubb-often-buy-close-dialog{background:#fff;border-radius:",[0,24],";font-family:PingFangSC;height:",[0,288],";left:50%;line-height:",[0,40],";position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,580],"}\n.",[1],"ubb-often-buy-center-area,.",[1],"ubb-often-buy-close-dialog{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center}\n.",[1],"ubb-often-buy-center-area{color:#1a1a1a;font-size:",[0,28],";font-weight:400;padding-top:",[0,30],"}\n.",[1],"ubb-often-buy-bottom-text{padding-top:",[0,5],"}\n.",[1],"ubb-often-buy-btn-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;padding-top:",[0,40],"}\n.",[1],"ubb-often-buy-cancel-btn{background:#fff;border:",[0,2]," solid #fa2c19;color:#fa2c19;height:",[0,64],";margin-right:",[0,20],"}\n.",[1],"ubb-often-buy-cancel-btn,.",[1],"ubb-often-buy-confirm-btn{-webkit-align-items:center;align-items:center;border-radius:",[0,34.62],";display:-webkit-flex;display:flex;font-family:PingFangSC;font-size:",[0,28],";font-weight:600;-webkit-justify-content:center;justify-content:center;line-height:",[0,28],";width:",[0,232],"}\n.",[1],"ubb-often-buy-confirm-btn{background:linear-gradient(116deg,#ff404f,#fa2c19);box-shadow:inset ",[0,0]," ",[0,-2]," ",[0,12]," hsla(0,0%,100%,.6),",[0,0]," ",[0,4]," ",[0,16]," rgba(250,44,25,.32);color:#fff;height:",[0,68],"}\n",],undefined,{path:"./components/ubb-often-buy/components/closeDialog/close-dialog.wxss"});__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/components/productItem/product-item.wxss'] = setCssToHead(["@font-face{font-family:JDZhengHT-Regular;font-style:normal;font-weight:400;src:url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.eot\x22);src:url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.eot?#iefix\x22) format(\x22embedded-opentype\x22),url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.woff\x22) format(\x22woff\x22),url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.ttf\x22) format(\x22truetype\x22),url(\x22https://storage.360buyimg.com/fonts-css/BngxcPcvByWMdIyEkMSE.svg#JDZhengHT\x22) format(\x22svg\x22)}\n.",[1],"ubb-often-buy-product-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;margin-right:",[0,20],";width:",[0,190],"}\n.",[1],"ubb-often-buy-product-img-3,.",[1],"ubb-often-buy-product-item-3{width:",[0,210],"}\n.",[1],"ubb-often-buy-product-img-container{background:#fff;border-radius:",[0,8],";overflow:hidden;position:relative}\n.",[1],"ubb-often-buy-product-img{border-radius:",[0,8],";height:",[0,190],";width:",[0,190],"}\n.",[1],"ubb-often-buy-product-corner{background:#ffe3e3;border-radius:0 ",[0,8]," 0 ",[0,8],";color:#f2270c;-webkit-justify-content:center;justify-content:center;opacity:1;position:absolute;right:0;top:0;width:",[0,101],";z-index:1}\n.",[1],"ubb-often-buy-product-corner,.",[1],"ubb-often-buy-product-rights{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;font-family:PingFangSC;font-size:",[0,20],";font-weight:400;height:",[0,32],"}\n.",[1],"ubb-often-buy-product-rights{-webkit-align-self:flex-start;align-self:flex-start;background:#ffe690;border-radius:",[0,4]," ",[0,16]," ",[0,16]," ",[0,4],";color:#a25121;margin-top:",[0,12],";max-width:100%}\n.",[1],"ubb-often-buy-product-rights-red{background:linear-gradient(135deg,#f2140c,#f2270c 69.83950099728881%,#f24d0c);color:#fff}\n.",[1],"ubb-often-buy-product-rights-text{max-width:100%;overflow:hidden;padding:0 ",[0,10],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"ubb-often-buy-product-bottom{-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,10],";width:100%}\n.",[1],"ubb-often-buy-product-bottom,.",[1],"ubb-often-buy-product-price{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"ubb-often-buy-product-price{-webkit-align-items:baseline;align-items:baseline;color:#f2270c;font-family:JDZhengHT-Regular;font-weight:400}\n.",[1],"ubb-often-buy-product-price-24{font-size:",[0,24],"}\n.",[1],"ubb-often-buy-product-price-32{font-size:",[0,32],"}\n.",[1],"ubb-often-buy-product-sub-price{color:#999;font-family:PingFangSC;font-size:",[0,20],";font-weight:400}\n.",[1],"ubb-often-buy-product-cart-img{height:",[0,50],";width:",[0,50],"}\n",],undefined,{path:"./components/ubb-often-buy/components/productItem/product-item.wxss"});__wxAppCode__['plugin-private://wxa5bf5ee667d91626/components/ubb-often-buy/ubb-often-buy.wxss'] = setCssToHead([".",[1],"ubb-often-buy-container{background-image:url(\x22https://img12.360buyimg.com/imagetools/jfs/t1/149477/18/22088/5143/626791c5E4976bcf2/b191a97199e7510a.png\x22);background-repeat:no-repeat;background-size:100% auto;border-radius:",[0,16],";box-sizing:border-box;margin:0 auto;padding-bottom:",[0,20],";width:",[0,710],"}\n.",[1],"ubb-often-buy-item:first-child{margin-left:",[0,20],"}\n.",[1],"ubb-often-buy-floor-title-container{background-repeat:no-repeat;background-size:100% 100%;box-sizing:border-box;height:",[0,72],";-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,20],";width:",[0,710],"}\n.",[1],"ubb-often-buy-floor-title,.",[1],"ubb-often-buy-floor-title-container{-webkit-flex-direction:row;flex-direction:row}\n.",[1],"ubb-often-buy-floor-title,.",[1],"ubb-often-buy-floor-title-container,.",[1],"ubb-often-buy-title-left-area{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"ubb-often-buy-floor-title-text{color:#000;font-family:PingFangSC;font-size:",[0,32],";font-weight:600}\n.",[1],"ubb-often-buy-floor-title-img{height:",[0,32],";margin-left:",[0,10],";width:",[0,32],"}\n.",[1],"ubb-often-buy-floor-close-btn{background-image:url(\x22https://img10.360buyimg.com/imagetools/jfs/t1/231946/25/6135/1797/656d8fc1Fa1fd8ee0/0f9e08afdce3573f.png\x22);background-repeat:no-repeat;background-size:100% 100%;height:",[0,40],";width:",[0,40],"}\n.",[1],"ubb-often-buy-floor-sub-title-text{color:#666;font-family:PingFangSC;font-size:",[0,24],";font-weight:400;padding-left:",[0,12],"}\n.",[1],"ubb-often-buy-item-container{-webkit-overflow-scrolling:touch;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;overflow:scroll}\n.",[1],"ubb-often-buy-item-container::-webkit-scrollbar{display:none}\n.",[1],"ubb-often-buy-close-dialog-container{background-color:rgba(0,0,0,.75);bottom:0;left:0;overflow:auto;position:fixed;right:0;top:0;z-index:9999}\n",],undefined,{path:"./components/ubb-often-buy/ubb-often-buy.wxss"});
}})();var __pluginFrameEndTime_wxa5bf5ee667d91626__ = Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx84=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84 || [];
__WXML_GLOBAL__.ops_set.$gwx84=z;
__WXML_GLOBAL__.ops_init.$gwx84=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx84();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/ubb_often_buy/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/ubb_often_buy/');$gwx84_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_0 || [];
function gz$gwx84_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'347'])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_0=true;
var x=['./pages/ubb_often_buy/components/ubb_often_buy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_0_1()
var oB=_n('view')
var xC=_n('ubb-often-buy')
_rz(z,xC,'biz',0,e,s,gg)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ubb_often_buy/components/ubb_often_buy.wxml'] = [$gwx84_XC_0, './pages/ubb_often_buy/components/ubb_often_buy.wxml'];else __wxAppCode__['pages/ubb_often_buy/components/ubb_often_buy.wxml'] = $gwx84_XC_0( './pages/ubb_often_buy/components/ubb_often_buy.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/ubb_often_buy/components/ubb_often_buy.wxss'] = setCssToHead([],undefined,{path:"./pages/ubb_often_buy/components/ubb_often_buy.wxss"});
}