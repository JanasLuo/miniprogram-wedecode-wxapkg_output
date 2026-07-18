var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('minsu-advertisement/detail/card',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('minsu-advertisement/detail/index',{"component":true,"usingComponents":{"minsu-ad-card":"./card"}});__wxCodeSpace__.addComponentStaticConfig('minsu-advertisement/index',{"usingComponents":{"list-minsu-advertisement":"./list/index","detail-minsu-advertisement":"./detail/index"}});__wxCodeSpace__.addComponentStaticConfig('minsu-advertisement/list/card',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('minsu-advertisement/list/index',{"component":true,"usingComponents":{"minsu-ad-card":"./card"}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx104=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104 || [];
__WXML_GLOBAL__.ops_set.$gwx104=z;
__WXML_GLOBAL__.ops_init.$gwx104=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx104();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("minsu-advertisement/common/helpers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;function t(){return(t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e}).apply(this,arguments)}exports.__esModule=!0,exports.getWakeUpType=n,exports.getHotelListBannerInfo=function(e){return o.getRequire("apis").then((function(t){return Promise.all([t.io.post(t.MINSU_DOMAIN+"/search/api/v1/recommend/hotelListBannerInfoV2?phx_wake_up_type=group_wxapp_entry&phx_wake_up_source=entry_feed",e),i(t)]).then((function(e){var t=e[1];return t?(t.isCached||u("b_7idkfctq",{test_key:a,strategy_key:t.paramKey},{},{cid:"c_1z31bpbv"}),"B"===t.paramKey?e[0]:{ignoreError:!0}):{resList:e}}))}))},exports.getHotelDetailBannerInfo=function(e){return o.getRequire("apis").then((function(t){return t.io.post(t.MINSU_DOMAIN+"/search/api/v1/recommend/hotelDetailBannerInfo?phx_wake_up_type=group_wxapp_entry&phx_wake_up_source=hotel_poi_recommend",e)}))},exports.reportError=function(e){var t=e.category,r=void 0===t?"jsError":t,n=e.sec_category,a=e.level,i=void 0===a?"error":a,u=e.content,c=void 0===u?"":u;o.getRequire("utils").then((function(e){var t=e.getOwl()&&e.getOwl().owl;t&&t.error&&n&&t.error.pushError({category:r,sec_category:n,level:i,content:c},!0)}))},exports.navigateToMinsuAdLanding=function(t,r,n){e.showLoading({title:"跳转中..."}),Promise.all([o.getRequire("utils"),o.getRequire("common")]).then((function(a){var i=a[0]&&a[0].Nifty,u=a[1]&&a[1].stringify||function(){return""},c="https://iphx.meituan.com";try{c="qa"===i.Core.env.getEnv().apiEnv?"http://iphx.ia.test.meituan.com":"https://iphx.meituan.com"}catch(e){console.error(e)}var p=(t||"").split("?"),l=p&&p[1];!function(t,r){void 0===r&&(r={});Promise.all([o.getRequire("utils"),o.getRequire("urls")]).then((function(o){var n=o[0]&&o[0].Nifty,a=o[1]&&o[1].getToken||function(){return""},i=s(t),u=i.phx_wake_up_type,c=i.phx_wake_up_source,p="/pages/web/web?openUrl="+encodeURIComponent(t)+"&needLogin=1";u&&c&&(p=p+"&phx_wake_up_type="+u+"&phx_wake_up_source="+c);var l="";try{l=n.Core.cache("hotel_userInfo").getSync().uuid}catch(e){console.error(e)}e.hideLoading(),console.log("跳转民宿小程序:",p,r),e.navigateToMiniProgram({appId:"wxc147016e2b3bf9d6",path:p,extraData:{tokenToMinsu:a(),tagToReport:r,originMpUuid:l}})})).catch((function(){e.hideLoading()}))}(l?c+"/recommend-web?"+l:c+"/recommend-web?"+u({cityId:r.cityId,dateBegin:r.checkInDate,dateEnd:r.checkOutDate}),n)})).catch((function(){e.hideLoading()}))},exports.lxModuleView=u,exports.lxModuleClick=function(e,r,n,a){o.getRequire("utils").then((function(o){var i=o.Nifty;try{i.Core.lx.moduleClick(e,t({},n||{},{custom:c(r||{},o)}),a||{})}catch(e){console.error(e)}}))},exports.lxSetTag=function(e){o.getRequire("utils").then((function(t){var r=t.Nifty;try{var o={};Object.keys(e).forEach((function(r){o[r]=c(e[r],t)})),r.Core.lx.setTag("airbnb",o)}catch(e){console.error(e)}}))},exports.getCommonLxParams=c,exports.getValidDate=function(e,t){var r=l(new Date),o=new Date;o.setDate(o.getDate()+1);var n=l(o);if(p(e)&&p(t)&&Number(e)<Number(t)&&Number(e)>=r)return{dateBegin:e,dateEnd:t};return{dateBegin:r,dateEnd:n}},exports.ProductTagType=void 0;var r,o=(r={utilsPromise:null,apisPromise:null,urlsPromise:null,commonPromise:null,getRequire:function(e){return r[e+"Promise"]?r[e+"Promise"]:"function"!=typeof r[e]?Promise.reject("name: "+e+" 不存在"):(r[e+"Promise"]=r[e]().catch((function(t){return console.error(t),r[e+"Promise"]=r[e]().catch((function(t){return console.error(t),r[e+"Promise"]=null,Promise.reject(e+"Promise 加载失败")})),r[e+"Promise"]})),r[e+"Promise"])}},Object.assign(r,{utils:function(){return require.async("../../hotel/utils/minsu/utils")},apis:function(){return require.async("../../hotel/utils/minsu/apis")},urls:function(){return require.async("../../hotel/utils/minsu/urls")},common:function(){return require.async("../../hotel/utils/minsu/common")}}),r);function n(){return"group_wxapp_entry"}exports.ProductTagType={Normal:1,Optimal:2,Strategic:3,Landlord:4,Platform:5};var a="onesToAB20221109";function i(e){var t=getApp();return t.$zhenguo=t.$zhenguo||{},t.$zhenguo.globalData=t.$zhenguo.globalData||{},t.$zhenguo.globalData.abTestTags=t.$zhenguo.globalData.abTestTags||{},t.$zhenguo.globalData.abTestTags[a]?Promise.resolve({isCached:!0,paramKey:t.$zhenguo.globalData.abTestTags[a]}):e.io.post(e.MINSU_DOMAIN+"/abtest/api/v2/query/getExpParam",{testKey:a}).then((function(e){return t.$zhenguo.globalData.abTestTags[a]=e.paramKey,e}))}function u(e,r,n,a){o.getRequire("utils").then((function(o){var i=o.Nifty;try{i.Core.lx.moduleView(e,t({},n||{},{custom:c(r||{},o)}),a||{})}catch(e){console.error(e)}}))}function c(e,r){var o=r.Nifty,n={},a={};try{n=o.Core.cache("hotel_location").getSync()||{},a=o.Core.cityInfo.getSelectCity()||{}}catch(e){console.error(e)}var i=s(e.jumpUrl),u=i.phx_wake_up_type,c=void 0===u?-999:u,p=i.phx_wake_up_source,l=void 0===p?-999:p;return t({user_type:"guest",city_id:a.id||-999,city_name:a.name||-999,phx_wake_up_type:c,phx_wake_up_source:l,phx_geo_city_id:n.id||-999,phx_geo_city_name:n.name||-999},e)}function s(e){var t=(/phx_wake_up_type=([^&]+)/.exec(e||"")||[])[1],r=(/phx_wake_up_source=([^&]+)/.exec(e||"")||[])[1];return t&&r?{phx_wake_up_type:t,phx_wake_up_source:r}:{}}function p(e){return/^\d{8}$/.test(e)}function l(e){return 1e4*e.getFullYear()+100*(e.getMonth()+1)+e.getDate()}
},{isPage:false,isComponent:false,currentFile:'minsu-advertisement/common/helpers.js'});$gwx104_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_0 || [];
function gz$gwx104_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCard'])
Z([3,'card-container'])
Z([3,'cc__bg-container'])
Z([3,'cc__cover-image'])
Z([3,'heightFix'])
Z([[7],[3,'coverImage']])
Z([[2,'&&'],[[7],[3,'productTagList']],[[2,'>'],[[6],[[7],[3,'productTagList']],[3,'length']],[1,0]]])
Z([[7],[3,'markUrl']])
Z([3,'cc__mark'])
Z([3,'widthFix'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_0=true;
var x=['./minsu-advertisement/detail/card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_0_1()
var oB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var cF=_mz(z,'image',['class',3,'mode',1,'src',2],[],e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var hG=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(fE,hG)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/detail/card.wxml'] = [$gwx104_XC_0, './minsu-advertisement/detail/card.wxml'];else __wxAppCode__['minsu-advertisement/detail/card.wxml'] = $gwx104_XC_0( './minsu-advertisement/detail/card.wxml' );
	;__wxRoute = "minsu-advertisement/detail/card";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/detail/card.js";define("minsu-advertisement/detail/card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}).apply(this,arguments)}var e=require("../common/helpers").ProductTagType,r="https://p0.meituan.net/travelcube/8b4781084710c02563d519a70afa563c4698.png";Component({properties:{info:{type:Object,observer:function(t){this.buildCardData(t)}}},data:{arrowStyle:"",markUrl:null,coverImage:null,title:"",score:"",scoreDesc:"",extraDesc:"",priceList:[],productTagList:[],url:""},methods:{buildCardData:function(t){var e=t||this.properties.info;if(e&&e.coverUrl){var o="";e.avgScoreDesc&&(o+=" "+e.avgScoreDesc),e.ugcDesc&&(o+=" "+e.ugcDesc);var i=r;try{i=r}catch(t){console.error(t)}this.setData({coverImage:e.coverUrl,title:e.title||"附近热销品质民宿",score:(e.avgScore/10).toFixed(1),scoreDesc:o,productTagList:this.getProductTagList(e),priceList:this.getPriceList(e),markUrl:i,arrowStyle:'background:url("'+this.getArrowBgImageStyle("#DF162E")+'") no-repeat top left;',url:e.url})}},getProductTagList:function(r){return r&&r.productTagInfoList&&r.productTagInfoList.length?r.productTagInfoList.filter((function(t){return t&&t.tagName&&[e.Landlord,e.Optimal,e.Platform].indexOf(t.tagType)})).map((function(r){return t({},r,{className:r.tagType===e.Optimal?"blue":""})})).slice(0,5):[]},getPriceList:function(t){if(!t)return["价格优惠"];var e=(t.lowestPrice||0)/100,r=(t.lowestPriceDesc||"价格低至"+e+"元起").split(e);return 2!==r.length&&(r=["价格低至","元起"]),[r[0],e,r[1]]},getArrowBgImageStyle:function(t){return void 0===t&&(t="#DF162E"),"data:image/svg+xml,%3Csvg width='6' height='10' viewBox='0 0 6 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4-4 4' stroke='"+encodeURIComponent(t)+"' stroke-width='1.2' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"},onClickCard:function(){this.triggerEvent("goToLanding",{url:this.data.url})}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/detail/card.js'});require("minsu-advertisement/detail/card.js");$gwx104_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_1 || [];
function gz$gwx104_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerInfo']])
Z([3,'goToLanding'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_1=true;
var x=['./minsu-advertisement/detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_1_1()
var cI=_v()
_(r,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
var oJ=_mz(z,'minsu-ad-card',['bind:goToLanding',1,'info',1],[],e,s,gg)
_(cI,oJ)
}
cI.wxXCkey=1
cI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/detail/index.wxml'] = [$gwx104_XC_1, './minsu-advertisement/detail/index.wxml'];else __wxAppCode__['minsu-advertisement/detail/index.wxml'] = $gwx104_XC_1( './minsu-advertisement/detail/index.wxml' );
	;__wxRoute = "minsu-advertisement/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/detail/index.js";define("minsu-advertisement/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e}).apply(this,arguments)}var t=require("../common/helpers"),a=t.getHotelDetailBannerInfo,n=t.navigateToMinsuAdLanding,r=t.reportError,i=t.lxModuleView,o=t.lxModuleClick,l=t.lxSetTag,d=t.getWakeUpType,c=t.getValidDate;Component({properties:{hotelParams:{type:Object,observer:function(e){var t=this;this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout((function(){t.queryHotelDetailBannerInfo(e)}),500)}}},data:{bannerInfo:null},methods:{queryHotelDetailBannerInfo:function(t){var n=this,o=t||this.properties.hotelParams,l=this.getFinalParams(o);console.log("[民宿]酒店详情原生广告参数",l,o),this.isInvalidFinalParams(l)?r({sec_category:"[民宿]酒店详情推荐列表原生广告-参数缺失",level:"warn",content:JSON.stringify({finalParams:l,hotelParams:o})}):a(l).then((function(t){if(console.log("[民宿]酒店详情原生广告接口结果",t),t&&t.coverUrl){var a=t.url?t.url.replace(/phx_wake_up_type=[^&]+/,"phx_wake_up_type="+d()):t.url;n.setData({bannerInfo:e({},t,{url:a,cityId:l.cityId})}),i("b_airbnb_1cj9d47v_mv",{jumpUrl:n.data.bannerInfo.url,phx_recommend_info:"-999"},null,{cid:"c_airbnb_euacfdjy"}),t.title&&i("b_airbnb_ietgx76s_mv",{jumpUrl:n.data.bannerInfo.url,title:n.data.bannerInfo.title,adStrategy:n.data.bannerInfo.adStrategy,adSelectScene:n.data.bannerInfo.adSelectScene,scene_info:n.data.bannerInfo.adStrategy||"-999"},null,{cid:"c_airbnb_euacfdjy"})}else n.setData({bannerInfo:null}),r({sec_category:"[民宿]酒店详情推荐列表原生广告-返回空数据",level:"info",content:JSON.stringify({finalParams:l,res:t})})})).catch((function(e){!e||e.errMsg&&e.errMsg.indexOf("request:fail")>=0||(e.data&&"number"==typeof e.data.status&&[0,200,401,40102,1001].indexOf(e.data.status)<0?r({category:"ajaxError",sec_category:"[民宿]AJAX_ERROR: "+e.data.status+" | getHotelDetailBannerInfo",content:JSON.stringify({request:{method:"POST",data:l,url:"getHotelDetailBannerInfo"},response:{data:e.data,statusCode:e.statusCode}}),level:e.data.status<2e3?"error":"warn"}):r({sec_category:"[民宿]getHotelDetailBannerInfo 请求处理异常",content:JSON.stringify(e||{}),level:"error"}))}))},getFinalParams:function(t){if(t&&t.cityId&&t.checkInDate&&t.checkOutDate&&t.poiId&&t.poiLatitude&&t.poiLongitude){var a=e({cityId:t.cityId,poiId:t.poiId,poiDoubleLatitude:t.poiLatitude,poiDoubleLongitude:t.poiLongitude},c(t.checkInDate,t.checkOutDate));return t.poiName&&(a.poiName=t.poiName),t.goodsMinPrice&&(a.goodsMinPrice=t.goodsMinPrice),a}},isInvalidFinalParams:function(e){return!e||!(e.cityId&&e.dateBegin&&e.dateEnd&&e.poiId&&e.poiDoubleLatitude&&e.poiDoubleLongitude)},goToLanding:function(e){var t=(e&&e.detail||{}).url,a={c_airbnb_euacfdjy:{bid:"b_airbnb_1cj9d47v_mc",title:this.data.bannerInfo.title,adStrategy:this.data.bannerInfo.adStrategy,adSelectScene:this.data.bannerInfo.adSelectScene,jumpUrl:t}};l(a),o("b_airbnb_1cj9d47v_mc",{jumpUrl:this.data.bannerInfo.url},null,{cid:"c_airbnb_euacfdjy"}),n(t,this.properties.hotelParams,a)}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/detail/index.js'});require("minsu-advertisement/detail/index.js");$gwx104_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_2 || [];
function gz$gwx104_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_2=true;
var x=['./minsu-advertisement/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_2_1()
var aL=_n('list-minsu-advertisement')
_(r,aL)
var tM=_n('detail-minsu-advertisement')
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/index.wxml'] = [$gwx104_XC_2, './minsu-advertisement/index.wxml'];else __wxAppCode__['minsu-advertisement/index.wxml'] = $gwx104_XC_2( './minsu-advertisement/index.wxml' );
	;__wxRoute = "minsu-advertisement/index";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/index.js";define("minsu-advertisement/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../npm/@mtfe/archer/dist/es6/index.js").page)({onLoad:function(){}});
},{isPage:true,isComponent:true,currentFile:'minsu-advertisement/index.js'});require("minsu-advertisement/index.js");$gwx104_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_3 || [];
function gz$gwx104_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickCard'])
Z([3,'card-container'])
Z([[7],[3,'backgroundStyle']])
Z([3,'cc__cover-container'])
Z([3,'cc__cover-image'])
Z([3,'heightFix'])
Z([[7],[3,'coverImage']])
Z([[7],[3,'markUrl']])
Z([3,'cc__cover-mark'])
Z([3,'widthFix'])
Z(z[7])
Z([[7],[3,'badgeImageUrl']])
Z([3,'cc__cover-badge'])
Z(z[9])
Z(z[11])
Z([3,'cc__content-container'])
Z([[7],[3,'topImageUrl']])
Z([3,'cc__topbar-image'])
Z(z[16])
Z([[7],[3,'locationDesc']])
Z([[2,'&&'],[[7],[3,'productTagList']],[[2,'>'],[[6],[[7],[3,'productTagList']],[3,'length']],[1,0]]])
Z([[7],[3,'apiExtraDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_3=true;
var x=['./minsu-advertisement/list/card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_3_1()
var bO=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',3,e,s,gg)
var fS=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(oP,fS)
var xQ=_v()
_(oP,xQ)
if(_oz(z,7,e,s,gg)){xQ.wxVkey=1
var cT=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
_(xQ,cT)
}
var oR=_v()
_(oP,oR)
if(_oz(z,11,e,s,gg)){oR.wxVkey=1
var hU=_mz(z,'image',['class',12,'mode',1,'src',2],[],e,s,gg)
_(oR,hU)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
oR.wxXCkey=1
oR.wxXCkey=3
_(bO,oP)
var oV=_n('view')
_rz(z,oV,'class',15,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,16,e,s,gg)){cW.wxVkey=1
var t1=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(cW,t1)
}
var oX=_v()
_(oV,oX)
if(_oz(z,19,e,s,gg)){oX.wxVkey=1
}
var lY=_v()
_(oV,lY)
if(_oz(z,20,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oV,aZ)
if(_oz(z,21,e,s,gg)){aZ.wxVkey=1
}
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
_(bO,oV)
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/list/card.wxml'] = [$gwx104_XC_3, './minsu-advertisement/list/card.wxml'];else __wxAppCode__['minsu-advertisement/list/card.wxml'] = $gwx104_XC_3( './minsu-advertisement/list/card.wxml' );
	;__wxRoute = "minsu-advertisement/list/card";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/list/card.js";define("minsu-advertisement/list/card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(){return(t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t}).apply(this,arguments)}var e=require("../common/helpers").ProductTagType;Component({properties:{info:{type:Object,observer:function(t){this.buildCardData(t)}}},data:{backgroundStyle:"",priceLeftButtonBgStyle:"",priceRightBorderStyle:"",priceRightTextStyle:"",arrowStyle:"",coverImage:null,badgeImageUrl:null,markUrl:null,topImageUrl:null,title:"",score:"",scoreDesc:"",locationDesc:"",extraDesc:"",apiExtraDesc:"",priceList:[],productTagList:[],url:""},methods:{buildCardData:function(e){var r=e||this.properties.info;if(r&&r.coverUrl){var o="";r.avgScoreDesc&&(o+=" "+r.avgScoreDesc),r.ugcDesc&&(o+=" "+r.ugcDesc),this.setData(t({coverImage:r.coverUrl,title:r.title||"附近热销品质民宿",score:(r.avgScore/10).toFixed(1),scoreDesc:o,productTagList:this.getProductTagList(r),priceList:this.getPriceList(r),apiExtraDesc:r.extraDesc,locationDesc:r.locationDesc,url:r.url,arrowStyle:'background:url("'+this.getArrowBgImageStyle("#DF162E")+'") no-repeat top left;'},this.getDataFromMaterial(r)))}},getDataFromMaterial:function(t){var e=this.parseMaterialInfo(t&&t.deliverInfo&&t.deliverInfo.materialJson);if(!e)return{};var r=e.mtMarkUrlV2;try{r=e.mtMarkUrlV2}catch(t){console.error(t)}var o={badgeImageUrl:e.badgeImageUrlV2,topImageUrl:e.topImageUrlV2,markUrl:r,arrowStyle:'background:url("'+this.getArrowBgImageStyle(e.priceTextColor||"#DF162E")+'") no-repeat top left;'};return e.startColor&&e.endColor&&(o.backgroundStyle="background: linear-gradient(to bottom, "+e.startColor+", "+e.endColor+")"),e.bgImageUrl&&(o.backgroundStyle="background: url("+e.bgImageUrl+") top center no-repeat;background-size: 100%"),e.priceStartColor&&e.priceEndColor&&(o.priceLeftButtonBgStyle="background: linear-gradient(to right, "+e.priceStartColor+", "+e.priceEndColor+")"),e.priceBorderColor&&(o.priceRightBorderStyle="border-color:"+e.priceBorderColor),e.priceTextColor&&(o.priceRightTextStyle="color:"+e.priceTextColor),e.nativeAdEntranceData&&e.nativeAdEntranceData.title&&(o.title=e.nativeAdEntranceData.title),e.nativeAdEntranceData&&e.nativeAdEntranceData.extraDesc&&(o.extraDesc=e.nativeAdEntranceData.extraDesc),o},parseMaterialInfo:function(t){if("string"==typeof t)try{return JSON.parse(t)}catch(t){}return t},getProductTagList:function(r){return r&&r.productTagInfoList&&r.productTagInfoList.length?r.productTagInfoList.filter((function(t){return t&&t.tagName&&[e.Landlord,e.Optimal,e.Platform].indexOf(t.tagType)})).map((function(r){return t({},r,{className:r.tagType===e.Optimal?"blue":""})})).slice(0,5):[]},getPriceList:function(t){if(!t)return["价格优惠"];var e=(t.lowestPrice||0)/100,r=(t.lowestPriceDesc||"价格低至"+e+"元起").split(e);return 2!==r.length&&(r=["价格低至","元起"]),[r[0],e,r[1]]},getArrowBgImageStyle:function(t){return void 0===t&&(t="#DF162E"),"data:image/svg+xml,%3Csvg width='6' height='10' viewBox='0 0 6 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4-4 4' stroke='"+encodeURIComponent(t)+"' stroke-width='1.2' fill='none' fill-rule='evenodd' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"},onClickCard:function(){this.triggerEvent("goToLanding",{url:this.data.url})}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/list/card.js'});require("minsu-advertisement/list/card.js");$gwx104_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx104_XC_4 || [];
function gz$gwx104_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bannerInfo']])
Z([3,'goToLanding'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx104_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx104_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx104_XC_4=true;
var x=['./minsu-advertisement/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx104_XC_4_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_mz(z,'minsu-ad-card',['bind:goToLanding',1,'info',1],[],e,s,gg)
_(b3,o4)
}
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx104_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx104_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['minsu-advertisement/list/index.wxml'] = [$gwx104_XC_4, './minsu-advertisement/list/index.wxml'];else __wxAppCode__['minsu-advertisement/list/index.wxml'] = $gwx104_XC_4( './minsu-advertisement/list/index.wxml' );
	;__wxRoute = "minsu-advertisement/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="minsu-advertisement/list/index.js";define("minsu-advertisement/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(){return(e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(e[a]=n[a])}return e}).apply(this,arguments)}var t=require("../common/helpers"),n=t.getHotelListBannerInfo,a=t.navigateToMinsuAdLanding,r=t.reportError,o=t.lxModuleView,i=t.lxModuleClick,s=t.lxSetTag,c=t.getWakeUpType,l=t.getValidDate;Component({properties:{hotelParams:{type:Object,observer:function(e){var t=this;this.timerId&&clearTimeout(this.timerId),this.timerId=setTimeout((function(){t.queryHotelListBannerInfo(e)}),500)}}},data:{bannerInfo:null},methods:{queryHotelListBannerInfo:function(t){var a=this,i=t||this.properties.hotelParams,s=this.getFinalParams(i);console.log("[民宿]酒店列表原生广告参数",s,i),this.isInvalidFinalParams(s)?r({sec_category:"[民宿]酒店列表原生广告-参数缺失",level:"warn",content:JSON.stringify({finalParams:s,hotelParams:i})}):n(s).then((function(t){if(console.log("[民宿]酒店列表原生广告接口结果",t),t&&t.coverUrl){var n=t.url?t.url.replace(/phx_wake_up_type=[^&]+/,"phx_wake_up_type="+c()):t.url;a.setData({bannerInfo:e({},t,{url:n,cityId:s.cityId,phoenixRecommendInfo:s.phoenixRecommendInfo})}),o("b_airbnb_1cj9d47v_mv",{jumpUrl:a.data.bannerInfo.url,phx_recommend_info:s.phoenixRecommendInfo},null,{cid:"c_airbnb_fs9bhxq7"}),t.title&&o("b_airbnb_ietgx76s_mv",{jumpUrl:a.data.bannerInfo.url,title:a.data.bannerInfo.title,adStrategy:a.data.bannerInfo.adStrategy,adSelectScene:a.data.bannerInfo.adSelectScene,scene_info:a.data.bannerInfo.adStrategy||"-999"},null,{cid:"c_airbnb_fs9bhxq7"})}else a.setData({bannerInfo:null}),!t.ignoreError&&r({sec_category:"[民宿]酒店列表原生广告-返回空数据",level:"info",content:JSON.stringify({finalParams:s,res:t})})})).catch((function(e){!e||e.errMsg&&e.errMsg.indexOf("request:fail")>=0||(e.data&&"number"==typeof e.data.status&&[0,200,401,40102,1001].indexOf(e.data.status)<0?r({category:"ajaxError",sec_category:"[民宿]AJAX_ERROR: "+e.data.status+" | getHotelListBannerInfo",content:JSON.stringify({request:{method:"POST",data:s,url:"getHotelListBannerInfo"},response:{data:e.data,statusCode:e.statusCode}}),level:e.data.status<2e3?"error":"warn"}):r({sec_category:"[民宿]getHotelListBannerInfo 请求处理异常",content:JSON.stringify(e||{}),level:"error"}))}))},getLocationInfo:function(e){var t=(e||{}).intentionLocation;if(t&&t.location&&/,/.test(t.location)){var n=t.location.split(",");return{locationName:t.name||"",locationLatitude:n[0],locationLongitude:n[1]}}return{}},getFinalParams:function(t){if(t&&t.cityId&&t.checkInDate&&t.checkOutDate){var n=t.searchQuery||{},a=e({cityId:t.cityId,isLandmarkIntention:t.isLandMarkIntention||!1,newParams:n},l(t.checkInDate,t.checkOutDate),this.getLocationInfo(t));if(t.phoenixRecommendInfo&&(a.phoenixRecommendInfo=t.phoenixRecommendInfo),t.query&&(a.queryString=t.query),t.price){var r=t.price.split("~");isNaN(Number(r[0]))||isNaN(Number(r[1]))||(a.minPrice=r[0],a.maxPrice=r[1])}return t.hotelAreaIdList&&(a.hotelAreaIdList=t.hotelAreaIdList),t.districtIdList&&(a.districtIdList=t.districtIdList),t.areaNameList&&(a.areaNameList=t.areaNameList),n.hotel_type_poi&&(a.hotelTypePoi=n.hotel_type_poi),n.room_type_goods&&(a.roomTypeGoods=n.room_type_goods),n.unique_feature_poi&&(a.uniqueFeaturePoi=n.unique_feature_poi),n.breakfast_info_goods&&(a.breakfastInfoGoods=n.breakfast_info_goods),n.sort&&(a.sort=n.sort),a}},isInvalidFinalParams:function(e){return!e||!(e.cityId&&e.dateBegin&&e.dateEnd)},goToLanding:function(e){var t=(e&&e.detail||{}).url,n={c_airbnb_fs9bhxq7:{bid:"b_airbnb_1cj9d47v_mc",phx_recommend_info:this.data.bannerInfo.phoenixRecommendInfo,title:this.data.bannerInfo.title,adStrategy:this.data.bannerInfo.adStrategy,adSelectScene:this.data.bannerInfo.adSelectScene,jumpUrl:t}};s(n),i("b_airbnb_1cj9d47v_mc",{jumpUrl:this.data.bannerInfo.url},null,{cid:"c_airbnb_fs9bhxq7"}),a(t,this.properties.hotelParams,n)}}});
},{isPage:false,isComponent:true,currentFile:'minsu-advertisement/list/index.js'});require("minsu-advertisement/list/index.js");